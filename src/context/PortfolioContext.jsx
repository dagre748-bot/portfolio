import React, { createContext, useContext, useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { defaultPortfolioData } from '../lib/defaultData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const PortfolioContext = createContext();

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(defaultPortfolioData);
  const [loading, setLoading] = useState(true);

  const safeParseLocalData = (localData) => {
    try {
      const parsed = JSON.parse(localData);
      return {
        profile: {
          name: parsed?.profile?.name || defaultPortfolioData.profile.name,
          title: parsed?.profile?.title || defaultPortfolioData.profile.title,
          bio_summary: parsed?.profile?.bio_summary !== undefined ? parsed.profile.bio_summary : defaultPortfolioData.profile.bio_summary,
          about: {
            tagline: parsed?.profile?.about?.tagline || defaultPortfolioData.profile.about.tagline,
            bioParagraphs: parsed?.profile?.about?.bioParagraphs || defaultPortfolioData.profile.about.bioParagraphs,
            stats: parsed?.profile?.about?.stats || defaultPortfolioData.profile.about.stats,
            video_url: parsed?.profile?.about?.video_url !== undefined ? parsed.profile.about.video_url : defaultPortfolioData.profile.about.video_url || ''
          }
        },
        skills: parsed?.skills || defaultPortfolioData.skills,
        experiences: parsed?.experiences || defaultPortfolioData.experiences,
        projects: parsed?.projects || defaultPortfolioData.projects,
        education: parsed?.education || defaultPortfolioData.education,
        certifications: parsed?.certifications || defaultPortfolioData.certifications,
        reels: parsed?.reels || defaultPortfolioData.reels
      };
    } catch (e) {
      return defaultPortfolioData;
    }
  };

  const loadData = async () => {
    if (!isSupabaseConfigured || !supabase) {
      const localData = localStorage.getItem('portfolio_data');
      if (localData) {
        setPortfolioData(safeParseLocalData(localData));
      }
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      // Fetch all tables in parallel
      const [
        { data: profiles },
        { data: skills },
        { data: experiences },
        { data: projects },
        { data: education },
        { data: certifications },
        { data: reels }
      ] = await Promise.all([
        supabase.from('portfolio_profiles').select('*').order('created_at', { ascending: false }).limit(1),
        supabase.from('portfolio_skills').select('*').order('position', { ascending: true }),
        supabase.from('portfolio_experiences').select('*').order('position', { ascending: true }),
        supabase.from('portfolio_projects').select('*').order('position', { ascending: true }),
        supabase.from('portfolio_education').select('*').order('position', { ascending: true }),
        supabase.from('portfolio_certifications').select('*').order('position', { ascending: true }),
        supabase.from('portfolio_reels').select('*').order('position', { ascending: true })
      ]);

      // Rebuild stats from database format or fallback
      let parsedProfile = defaultPortfolioData.profile;
      if (profiles && profiles.length > 0) {
        const dbProfile = profiles[0];
        parsedProfile = {
          name: dbProfile.name,
          title: dbProfile.title,
          bio_summary: dbProfile.bio_summary,
          about: {
            tagline: dbProfile.tagline,
            bioParagraphs: dbProfile.bio_paragraphs,
            stats: typeof dbProfile.stats === 'string' ? JSON.parse(dbProfile.stats) : dbProfile.stats,
            video_url: dbProfile.biography_video_url || dbProfile.video_url || ''
          }
        };
      }

      // Load cached biography video URL if any from local storage
      let localBioVideo = '';
      try {
        const localData = localStorage.getItem('portfolio_data');
        if (localData) {
          localBioVideo = JSON.parse(localData)?.profile?.about?.video_url || '';
        }
      } catch (e) {}

      const fetchedData = {
        profile: {
          ...parsedProfile,
          about: {
            ...parsedProfile.about,
            video_url: parsedProfile.about?.video_url || localBioVideo || ''
          }
        },
        skills: skills && skills.length > 0 ? skills : defaultPortfolioData.skills,
        experiences: experiences && experiences.length > 0
          ? experiences.map(e => ({
              ...e,
              isCurrent: e.is_current || e.isCurrent || false,
              points: Array.isArray(e.points) ? e.points : [],
              tags: Array.isArray(e.tags) ? e.tags : []
            }))
          : defaultPortfolioData.experiences,
        projects: projects && projects.length > 0 ? projects : defaultPortfolioData.projects,
        education: education && education.length > 0 ? education : defaultPortfolioData.education,
        certifications: certifications && certifications.length > 0 ? certifications : defaultPortfolioData.certifications,
        reels: reels && reels.length > 0 ? reels : defaultPortfolioData.reels
      };

      setPortfolioData(fetchedData);
      localStorage.setItem('portfolio_data', JSON.stringify(fetchedData));
    } catch (err) {
      const localData = localStorage.getItem('portfolio_data');
      if (localData) {
        setPortfolioData(safeParseLocalData(localData));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const updateSectionData = async (section, newData) => {
    // 1. Update React state immediately (optimistic update)
    setPortfolioData((prev) => {
      const updated = { ...prev, [section]: newData };
      localStorage.setItem('portfolio_data', JSON.stringify(updated));
      return updated;
    });

    // 2. Persist to Supabase if configured
    if (isSupabaseConfigured && supabase) {
      try {
        const tableMap = {
          skills: 'portfolio_skills',
          experiences: 'portfolio_experiences',
          projects: 'portfolio_projects',
          education: 'portfolio_education',
          certifications: 'portfolio_certifications',
          reels: 'portfolio_reels'
        };

        const tableName = tableMap[section];
        if (tableName) {
          // Delete all records for this section then re-insert
          await supabase.from(tableName).delete().neq('id', '00000000-0000-0000-0000-000000000000');
          
          if (newData.length > 0) {
            const itemsToInsert = newData.map((item, idx) => {
              // Strip JS-only fields not in DB schema
              const { id, created_at, ...rest } = item;

              // Section-specific field mapping (camelCase → snake_case)
              if (section === 'experiences') {
                const { isCurrent, points, tags, ...expRest } = rest;
                return {
                  ...expRest,
                  is_current: isCurrent || false,
                  points: Array.isArray(points) ? points : [],
                  tags: Array.isArray(tags) ? tags : [],
                  position: idx
                };
              }

              if (section === 'reels') {
                return {
                  title: rest.title || 'Untitled',
                  description: rest.description || '',
                  video_url: rest.video_url || '',
                  platform: rest.platform || 'Custom',
                  category: rest.category || 'General',
                  thumbnail_url: rest.thumbnail_url || null,
                  position: idx
                };
              }

              return { ...rest, position: idx };
            });

            const { error: insertError } = await supabase.from(tableName).insert(itemsToInsert);
            if (insertError) {
              // silent — UI already updated via optimistic state
            }
          }
        }
      } catch (err) {
        // silent — optimistic update already applied
      }
    }
  };

  const updateProfileData = async (profileKey, newData) => {
    setPortfolioData((prev) => {
      const updated = {
        ...prev,
        profile: {
          ...prev.profile,
          [profileKey]: newData
        }
      };
      localStorage.setItem('portfolio_data', JSON.stringify(updated));
      return updated;
    });

    if (isSupabaseConfigured && supabase) {
      try {
        const { data } = await supabase.from('portfolio_profiles').select('id').order('created_at', { ascending: false }).limit(1);
        const profileId = data && data.length > 0 ? data[0].id : null;

        const updatedProfile = {
          ...portfolioData.profile,
          [profileKey]: newData
        };

        const dbObject = {
          name: updatedProfile.name,
          title: updatedProfile.title,
          bio_summary: updatedProfile.bio_summary,
          tagline: updatedProfile.about.tagline,
          bio_paragraphs: updatedProfile.about.bioParagraphs,
          stats: updatedProfile.about.stats,
          biography_video_url: updatedProfile.about.video_url || ''
        };

        if (profileId) {
          await supabase.from('portfolio_profiles').update(dbObject).eq('id', profileId);
        } else {
          await supabase.from('portfolio_profiles').insert(dbObject);
        }
      } catch (err) {
        // silent — profile saved to localStorage already
      }
    }
  };

  const resetToDefaults = async () => {
    setPortfolioData(defaultPortfolioData);
    localStorage.setItem('portfolio_data', JSON.stringify(defaultPortfolioData));

    if (isSupabaseConfigured && supabase) {
      try {
        await Promise.all([
          supabase.from('portfolio_profiles').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
          supabase.from('portfolio_skills').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
          supabase.from('portfolio_experiences').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
          supabase.from('portfolio_projects').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
          supabase.from('portfolio_education').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
          supabase.from('portfolio_certifications').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
          supabase.from('portfolio_reels').delete().neq('id', '00000000-0000-0000-0000-000000000000')
        ]);
        
        await supabase.from('portfolio_profiles').insert({
          name: defaultPortfolioData.profile.name,
          title: defaultPortfolioData.profile.title,
          bio_summary: defaultPortfolioData.profile.bio_summary,
          tagline: defaultPortfolioData.profile.about.tagline,
          bio_paragraphs: defaultPortfolioData.profile.about.bioParagraphs,
          stats: defaultPortfolioData.profile.about.stats
        });

        await supabase.from('portfolio_skills').insert(
          defaultPortfolioData.skills.map((s, idx) => ({ ...s, position: idx }))
        );

        await supabase.from('portfolio_experiences').insert(
          defaultPortfolioData.experiences.map((e, idx) => ({ ...e, position: idx }))
        );

        await supabase.from('portfolio_projects').insert(
          defaultPortfolioData.projects.map((p, idx) => ({ ...p, position: idx }))
        );

        await supabase.from('portfolio_education').insert(
          defaultPortfolioData.education.map((edu, idx) => ({ ...edu, position: idx }))
        );

        await supabase.from('portfolio_certifications').insert(
          defaultPortfolioData.certifications.map((c, idx) => ({ ...c, position: idx }))
        );

        await supabase.from('portfolio_reels').insert(
          defaultPortfolioData.reels.map((r, idx) => ({ ...r, position: idx }))
        );
      } catch (err) {
        // silent reset error
      }
    }
  };

  const renderIcon = (iconName, size = 24, className = '') => {
    if (React.isValidElement(iconName)) {
      return iconName;
    }
    const IconComponent = Icons[iconName] || Icons.Code2;
    return <IconComponent size={size} className={className} />;
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolioData,
        loading,
        updateSectionData,
        updateProfileData,
        resetToDefaults,
        renderIcon,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
