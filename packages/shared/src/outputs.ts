import { z } from "zod";

// What a recipe (a pipeline in the API) ends in. Not every recipe makes posts for the scheduler:
// one may only write scripts to film, pick clips from the owner's footage, or cut a reel.
// Whatever it makes still goes to the owner's review first. Only posts ever reach the scheduler;
// an approved script, clip list or reel stays in Postline (the outbox and coverage skip them).
//
// Think of it as a Java enum with a little metadata per constant.

export const OUTPUTS = ["post", "script", "clips", "reel"] as const;
export type Output = (typeof OUTPUTS)[number];
export const outputSchema = z.enum(OUTPUTS);

/** Parts of Postline a recipe or step needs that may not be built or switched on yet. */
export type Need = "library" | "cutting";

export interface OutputInfo {
  /** Plural, for "Makes ..." lines: "Posts", "Scripts to film". */
  name: string;
  /** One of them, for a post's label: "Post", "Script". */
  one: string;
  desc: string;
  /** What approving one does. */
  approved: string;
  /** What it needs before it can run, when that isn't in Postline yet. */
  needs?: Need[];
}

export const OUTPUT_INFO: Record<Output, OutputInfo> = {
  post: {
    name: "Posts",
    one: "Post",
    desc: "Posts for your accounts. Once you approve one it goes to your scheduler",
    approved: "Goes to your scheduler",
  },
  script: {
    name: "Scripts to film",
    one: "Script",
    desc: "A hook, the lines to say and a shot list. They stay in Postline for you to film",
    approved: "Ready to film. It stays in Postline and never goes to your scheduler",
  },
  clips: {
    name: "Clip picks",
    one: "Clip picks",
    desc: "Clips from your own footage for each line of a script, ready to cut",
    approved: "Ready to cut. It stays in Postline",
    needs: ["library"],
  },
  reel: {
    name: "Reels",
    one: "Reel",
    desc: "A 9:16 reel cut from your footage with captions, made on your computer",
    approved: "Goes to your scheduler once reel posting is in",
    needs: ["library", "cutting"],
  },
};

/** Why a step or recipe that needs this can't run yet. */
export const NEED_TEXT: Record<Need, string> = {
  library: "Needs your footage Library, which is coming in a later update",
  cutting: "Needs reel cutting on your computer, which is coming in a later update",
};

/** True when approved items of this output go to the scheduler. Only posts do, for now. */
export const toScheduler = (o: Output): boolean => o === "post";
