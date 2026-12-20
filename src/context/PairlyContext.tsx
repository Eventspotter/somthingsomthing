import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  generateAlias,
  INITIAL_POLL_OPTIONS,
  INITIAL_REPORTS,
  INITIAL_SHOUTOUTS,
  type ModerationReport,
  type PollOption,
  type ShoutoutCategory,
  type ShoutoutPost,
  type SparkThread,
} from '../data/iareData';

export type RoutePath =
  | '/'
  | '/lobby'
  | '/interests'
  | '/sparks'
  | '/shoutouts'
  | '/safety'
  | '/verify'
  | '/admin'
  | '/chat';

export interface UserProfile {
  verified: boolean;
  emailHash: string;
  alias: string;
  gender: 'Male' | 'Female' | 'Non-binary' | '';
  matchPreference: 'Opposite Gender' | 'Same Gender' | 'Any Gender';
  department: string;
  hideSameDepartment: boolean;
  selectedTags: string[];
  boostedTags: string[];
  sparkTokensLeft: number;
  karmaCount: number;
  sosStudyMode: boolean;
  sessionMood: string;
}

interface PairlyContextValue {
  route: RoutePath;
  navigate: (to: RoutePath) => void;
  user: UserProfile;
  verifyUser: (params: {
    email: string;
    gender: 'Male' | 'Female' | 'Non-binary';
    matchPreference: 'Opposite Gender' | 'Same Gender' | 'Any Gender';
    department: string;
    alias?: string;
  }) => void;
  rerollAlias: () => void;
  updateInterests: (selectedTags: string[], boostedTags: string[]) => void;
  toggleSosStudyMode: () => void;
  setSessionMood: (mood: string) => void;
  purgeAccount: () => void;
  shoutouts: ShoutoutPost[];
  addShoutout: (category: ShoutoutCategory, text: string) => void;
  toggleReaction: (postId: string, key: 'heart' | 'fire' | 'laugh' | 'hands') => void;
  addReply: (postId: string, text: string) => void;
  flagShoutout: (postId: string) => void;
  pollOptions: PollOption[];
  votedPollId: string | null;
  votePoll: (optionId: string) => void;
  sparks: SparkThread[];
  activeChatSparkId: string | null;
  setActiveChatSparkId: (id: string | null) => void;
  saveToSparks: (thread: SparkThread) => void;
  updateSparkThread: (id: string, updater: (t: SparkThread) => SparkThread) => void;
  reports: ModerationReport[];
  addReport: (report: ModerationReport) => void;
  resolveReport: (id: string, status: 'confirmed' | 'dismissed') => void;
}

const DEFAULT_USER: UserProfile = {
  verified: false,
  emailHash: '',
  alias: 'Velvet Synthwave #40',
  gender: '',
  matchPreference: 'Any Gender',
  department: 'CSE',
  hideSameDepartment: true,
  selectedTags: [],
  boostedTags: [],
  sparkTokensLeft: 2,
  karmaCount: 0,
  sosStudyMode: false,
  sessionMood: 'Chill & Late-Night',
};

const STORAGE_KEY = 'orbit_iare_state_v1';

function simpleHash(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'hmac_sha256_' + (h >>> 0).toString(16).padStart(8, '0') + '9a4e2f';
}

const PairlyContext = createContext<PairlyContextValue | null>(null);

export function PairlyProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RoutePath>('/');
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.user) return { ...DEFAULT_USER, ...parsed.user };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_USER;
  });

  const [shoutouts, setShoutouts] = useState<ShoutoutPost[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.shoutouts) && parsed.shoutouts.length > 0) {
          return parsed.shoutouts;
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_SHOUTOUTS;
  });

  const [pollOptions, setPollOptions] = useState<PollOption[]>(INITIAL_POLL_OPTIONS);
  const [votedPollId, setVotedPollId] = useState<string | null>(null);
  const [sparks, setSparks] = useState<SparkThread[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.sparks)) return parsed.sparks;
      }
    } catch {
      // ignore
    }
    return [];
  });
  const [activeChatSparkId, setActiveChatSparkId] = useState<string | null>(null);
  const [reports, setReports] = useState<ModerationReport[]>(INITIAL_REPORTS);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, shoutouts, sparks })
      );
    } catch {
      // ignore quota errors
    }
  }, [user, shoutouts, sparks]);

  const navigate = (to: RoutePath) => {
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const verifyUser: PairlyContextValue['verifyUser'] = ({
    email,
    gender,
    matchPreference,
    department,
    alias,
  }) => {
    const normalized = email.trim().toLowerCase().replace(/\+[^@]+(?=@)/, '');
    setUser((prev) => ({
      ...prev,
      verified: true,
      emailHash: simpleHash(normalized || 'iare-student'),
      alias: alias || prev.alias || generateAlias(),
      gender,
      matchPreference,
      department,
      selectedTags:
        prev.selectedTags.length >= 5
          ? prev.selectedTags
          : ['K-Dramas', 'Lo-Fi & Chill', 'Coding & DSA', 'Night Owl', 'Irani Chai Lover'],
      boostedTags:
        prev.boostedTags.length > 0
          ? prev.boostedTags
          : ['K-Dramas', 'Lo-Fi & Chill', 'Coding & DSA'],
    }));
  };

  const rerollAlias = () => {
    setUser((prev) => ({ ...prev, alias: generateAlias() }));
  };

  const updateInterests = (selectedTags: string[], boostedTags: string[]) => {
    setUser((prev) => ({ ...prev, selectedTags, boostedTags }));
  };

  const toggleSosStudyMode = () => {
    setUser((prev) => ({ ...prev, sosStudyMode: !prev.sosStudyMode }));
  };

  const setSessionMood = (mood: string) => {
    setUser((prev) => ({ ...prev, sessionMood: mood }));
  };

  const purgeAccount = () => {
    setUser({ ...DEFAULT_USER, alias: generateAlias() });
    setSparks([]);
    setActiveChatSparkId(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    navigate('/');
  };

  const addShoutout = (category: ShoutoutCategory, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const newPost: ShoutoutPost = {
      id: 'sh-' + Date.now(),
      category,
      text: clean,
      alias: user.alias,
      createdAt: Date.now(),
      timeAgo: 'just now',
      tinted: shoutouts.length % 2 === 1,
      reactions: { heart: 1, fire: 0, laugh: 0, hands: 0 },
      userReactions: ['heart'],
      replies: [],
    };
    setShoutouts((prev) => [newPost, ...prev]);
  };

  const toggleReaction = (
    postId: string,
    key: 'heart' | 'fire' | 'laugh' | 'hands'
  ) => {
    setShoutouts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const active = post.userReactions.includes(key);
        return {
          ...post,
          reactions: {
            ...post.reactions,
            [key]: Math.max(0, post.reactions[key] + (active ? -1 : 1)),
          },
          userReactions: active
            ? post.userReactions.filter((r) => r !== key)
            : [...post.userReactions, key],
        };
      })
    );
  };

  const addReply = (postId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setShoutouts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              replies: [
                ...post.replies,
                {
                  id: 'rep-' + Date.now(),
                  alias: user.verified ? user.alias : 'Verified Guest #11',
                  text: clean,
                  timeAgo: 'just now',
                },
              ],
            }
          : post
      )
    );
  };

  const flagShoutout = (postId: string) => {
    setShoutouts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, flagged: true } : p))
    );
  };

  const votePoll = (optionId: string) => {
    if (votedPollId === optionId) return;
    setPollOptions((prev) =>
      prev.map((opt) => {
        if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
        if (opt.id === votedPollId) return { ...opt, votes: Math.max(0, opt.votes - 1) };
        return opt;
      })
    );
    setVotedPollId(optionId);
  };

  const saveToSparks = (thread: SparkThread) => {
    setSparks((prev) => {
      const exists = prev.some((s) => s.id === thread.id);
      if (exists) return prev.map((s) => (s.id === thread.id ? thread : s));
      return [thread, ...prev];
    });
    setUser((prev) => ({
      ...prev,
      sparkTokensLeft: Math.max(0, prev.sparkTokensLeft - 1),
    }));
  };

  const updateSparkThread = (
    id: string,
    updater: (t: SparkThread) => SparkThread
  ) => {
    setSparks((prev) => prev.map((t) => (t.id === id ? updater(t) : t)));
  };

  const addReport = (report: ModerationReport) => {
    setReports((prev) => [report, ...prev]);
  };

  const resolveReport = (id: string, status: 'confirmed' | 'dismissed') => {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  return (
    <PairlyContext.Provider
      value={{
        route,
        navigate,
        user,
        verifyUser,
        rerollAlias,
        updateInterests,
        toggleSosStudyMode,
        setSessionMood,
        purgeAccount,
        shoutouts,
        addShoutout,
        toggleReaction,
        addReply,
        flagShoutout,
        pollOptions,
        votedPollId,
        votePoll,
        sparks,
        activeChatSparkId,
        setActiveChatSparkId,
        saveToSparks,
        updateSparkThread,
        reports,
        addReport,
        resolveReport,
      }}
    >
      {children}
    </PairlyContext.Provider>
  );
}

export function usePairly() {
  const ctx = useContext(PairlyContext);
  if (!ctx) throw new Error('usePairly must be used inside PairlyProvider');
  return ctx;
}
