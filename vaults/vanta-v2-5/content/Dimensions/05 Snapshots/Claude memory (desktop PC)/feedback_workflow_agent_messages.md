---
name: feedback-workflow-agent-messages
description: "Never SendMessage a workflow's own agent id: it resumes a SECOND copy that runs alongside the workflow's copy, both editing the same files (2026-11-09 tutorial builder). Stop the workflow first, or wait for it."
metadata:
  node_type: memory
  type: feedback
  originSessionId: f0813ac6-9976-4110-9255-2ce221f5ceb6
  modified: 2026-11-09T07:53:04.602Z
---

On 2026-11-09 a note sent with SendMessage to the tutorial workflow's implementer (`adab12138afa1445f`) did not
reach it. Instead it resumed a second copy of that agent from its transcript.

**What happened:**
- Both copies then edited Onboarding.luau and its scratch copies at the same time.
- The workflow's copy said it "never got" the message and asked which builder was real.
- The two copies' turns interleaved in one transcript file (two parentUuid chains).
- It was fixed by stopping the workflow (TaskStop on its task id) and keeping the resumed copy.

**Why:** messages to an agent id address the session's subagent registry, and a workflow's agents aren't in it, so
the harness starts a fresh copy from the transcript.

**How to apply:**
- To change what a running workflow agent does, either wait for the workflow, or stop the workflow (TaskStop) and
  then message or resume the agent.
- Messaging an agent that finished is fine: that resume is wanted.
- After any SendMessage that says "Resuming agent ...", check ListAgents and the transcript for a second writer.
