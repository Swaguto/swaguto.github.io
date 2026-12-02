---
title: The gap between a replay and a policy
description: What to measure when a robot has to recover from its own mistakes.
sample: true
author: Portfolio demo
---

Imagine a simulated robot reaching for a mug. A recorded trajectory can show that the arm and gripper are capable of lifting it from a particular starting pose. A learned policy faces a different problem. It has to choose each action from the current observation as the scene changes.

Even a small error during the reach can change the next observation. The gripper may nudge the mug, moving it a little farther away. If the policy has only seen demonstrations where the mug stays still until grasped, its next action may make the situation worse.

## Run three comparisons

1. **Replay the reference trajectory.** Keep the initial conditions fixed. This checks whether the expected part of the pipeline, such as retargeting or simulation setup, can produce the movement at all.
2. **Run the policy from the same initial conditions.** Let it observe the consequences of every action. This measures whether it can complete the task on the nominal setup.
3. **Run the policy with controlled variation.** Shift the mug, vary its orientation, or begin from a different gripper pose. Change one factor at a time so failures are easier to interpret.

## Record the first failure

A binary success rate is useful, but the same score can hide different problems. Track where each rollout first went off course. Did the robot miss the mug during the reach, close the gripper at the wrong time, or lose the mug during the lift?

Inspect a few runs from each group. A cluster of failures after contact points toward a different follow-up experiment than a cluster where the gripper never reaches the object. Start with the comparison that turns a failed rollout into a testable question.
