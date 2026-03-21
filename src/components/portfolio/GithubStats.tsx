import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Github, Star, Users, FolderGit2, CalendarClock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type GitHubUser = {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
};

type Repo = {
  stargazers_count: number;
};

const username = 'OmFukat-Dev';

export function GithubStats() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchStats = async () => {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
        ]);

        if (!userRes.ok || !repoRes.ok) {
          throw new Error('GitHub API request failed.');
        }

        const userData = (await userRes.json()) as GitHubUser;
        const repoData = (await repoRes.json()) as Repo[];

        if (mounted) {
          setUser(userData);
          setRepos(repoData);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError('Unable to load GitHub stats right now.');
        }
      }
    };

    fetchStats();
    return () => {
      mounted = false;
    };
  }, []);

  const totalStars = useMemo(() => repos.reduce((sum, repo) => sum + repo.stargazers_count, 0), [repos]);

  return (
    <section id="github" className="py-24 bg-background relative overflow-hidden section-glow">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[480px] h-[480px] bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">GitHub Impact</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Live developer statistics and contribution widgets straight from GitHub.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="glass-card card-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Public Repos</h3>
                <FolderGit2 className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold">{user?.public_repos ?? '—'}</p>
              <Badge variant="secondary" className="bg-muted w-fit">Open source</Badge>
            </div>

            <div className="glass-card card-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Followers</h3>
                <Users className="w-5 h-5 text-secondary" />
              </div>
              <p className="text-3xl font-bold">{user?.followers ?? '—'}</p>
              <Badge variant="secondary" className="bg-muted w-fit">Community</Badge>
            </div>

            <div className="glass-card card-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Total Stars</h3>
                <Star className="w-5 h-5 text-accent" />
              </div>
              <p className="text-3xl font-bold">{repos.length ? totalStars : '—'}</p>
              <Badge variant="secondary" className="bg-muted w-fit">Across repos</Badge>
            </div>

            <div className="glass-card card-hover rounded-2xl p-6 border border-white/5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold">Since</h3>
                <CalendarClock className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold">
                {user?.created_at ? new Date(user.created_at).getFullYear() : '—'}
              </p>
              <Badge variant="secondary" className="bg-muted w-fit">GitHub Journey</Badge>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card card-hover rounded-2xl p-6 border border-white/5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-muted">
                <Github className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Contribution Highlights</h3>
                <p className="text-sm text-muted-foreground">Auto-updating GitHub widgets</p>
              </div>
            </div>

            <div className="space-y-4">
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=tokyonight&hide_border=true`}
                alt="GitHub stats card"
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl border border-white/5"
              />
              <img
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=tokyonight&hide_border=true`}
                alt="GitHub streak stats"
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl border border-white/5"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
