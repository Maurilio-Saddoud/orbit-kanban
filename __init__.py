"""Orbit extends the native Kanban tools with an agent-readable ticket format."""
from pathlib import Path


def register(ctx):
    ctx.register_skill("issues", Path(__file__).parent / "skills" / "issues" / "SKILL.md")
