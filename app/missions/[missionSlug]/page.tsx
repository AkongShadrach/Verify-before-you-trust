      try {
        const resolved = await params;
        const [{ data: authData }, { data: missionData, error: missionError }] = await Promise.all([
          supabase.auth.getUser(),
          supabase
            .from("challenge_missions")
            .select("id,campaign_id,mission_number,title,briefing,objective,difficulty,challenge_count,completion_xp")
            .eq("slug", resolved.missionSlug)
            .eq("active", true)
            .maybeSingle(),
        ]);
        if (!active) return;
        const user = authData.user ?? null;
        setSignedIn(Boolean(user));
        if (missionError) throw new Error(missionError.message);
        if (!missionData) {
          setError("This mission is not available.");
          return;
        }

        const missionRow = missionData as Mission;
        setMission(missionRow);

        const [{ data: campaignData, error: campaignError }, { data: challengeData, error: challengeError }, { data: nextMission }] = await Promise.all([
          supabase
            .from("challenge_campaigns")
            .select("id,title,subtitle,description")
            .eq("id", missionRow.campaign_id)
            .eq("active", true)
            .maybeSingle(),
          supabase
            .from("challenge_definitions")
            .select("id,slug,title,description,challenge_type,difficulty,scenario_text,options,base_xp,bonus_xp,mission_order,time_limit_seconds")
            .eq("mission_id", missionRow.id)
            .eq("active", true)
            .order("mission_order", { ascending: true }),
          supabase
            .from("challenge_missions")
            .select("slug")
            .eq("campaign_id", missionRow.campaign_id)
            .eq("mission_number", missionRow.mission_number + 1)
            .eq("active", true)
            .maybeSingle(),
        ]);
        if (campaignError) throw new Error(campaignError.message);
        if (challengeError) throw new Error(challengeError.message);
        if (!campaignData) throw new Error("The campaign for this mission could not be loaded.");

        const normalized = ((challengeData ?? []) as Challenge[]).filter(
          (challenge) => Array.isArray(challenge.options) && challenge.options.length > 0,
        );
        setCampaign(campaignData as Campaign);
        setChallenges(normalized);
        setNextMissionSlug((nextMission as { slug?: string } | null)?.slug ?? null);

        if (user) {
          const { data: attempts, error: attemptsError } = await supabase
            .from("challenge_attempts")
            .select("challenge_id")
            .eq("user_id", user.id)
            .eq("status", "completed")
            .in("challenge_id", normalized.map((challenge) => challenge.id));
          if (!attemptsError) {
            const ids = new Set((attempts ?? []).map((attempt) => attempt.challenge_id));
            setCompletedChallengeIds(ids);
            setCompletedCount(ids.size);
            const firstUncompleted = normalized.findIndex((challenge) => !ids.has(challenge.id));
            if (firstUncompleted >= 0) {
              setCurrentIndex(firstUncompleted);
            } else if (normalized.length > 0) {
              setMissionComplete(true);
            }
          }

          const { data: progress } = await supabase
            .from("challenge_mission_progress")
            .select("status,completed_challenges,xp_earned")
            .eq("user_id", user.id)
            .eq("mission_id", missionRow.id)
            .maybeSingle();
          if (progress?.status === "completed") setMissionComplete(true);
          if (typeof progress?.completed_challenges === "number") setCompletedCount(progress.completed_challenges);
        }
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load this mission.");
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => { active = false; };
  }, [params, supabase]);

  const currentChallenge = challenges[currentIndex] ?? null;
  const isLast = currentIndex === challenges.length - 1;
  const progressPercent = challenges.length ? Math.round(((currentIndex + (result ? 1 : 0)) / challenges.length) * 100) : 0;

  useEffect(() => {
    if (!missionComplete) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [missionComplete]);

  useEffect(() => {
    if (!startedAt || !secondsLeft || result || !currentChallenge?.time_limit_seconds) return;
    const interval = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil(
          (new Date(startedAt).getTime() + currentChallenge.time_limit_seconds! * 1000 - Date.now()) / 1000,
        ),
      );
      setSecondsLeft(remaining);
      if (remaining === 0 && !submitting) {
        void submitAnswer(selectedIndex ?? 0, true);
      }
    }, 250);
    return () => window.clearInterval(interval);