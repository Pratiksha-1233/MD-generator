import { useGeneratorStore } from "../config"

export function generateDesign() {
  const base = useGeneratorStore.getState();
  const name = base.meta.projectName;
  const design = base.design;

  return `
# Design System - ${name}

---

# 1. Visual Theme & Atmosphere

## Design Philosophy

${design.philosophies
  .map((p) => `- ${p}\n`)
  .join("")
}

## Mood

${design.mood}

---

## Palettes

${design.palettes
  .map(
    (palette) => `
### ${palette.name || "Unnamed Palette"}

| Role | Hex |
|------|-----|
${palette.colors
  .map((color) => `| ${color.role} | ${color.hex} |`)
  .join("\n")}
`
  )
  .join("\n")}

# 3. Typography Rules

## Font Families

${design.fonts
  .map(
    (font) => `
### ${font.type || "Unnamed Font"}

${font.family}

Used for:

${font.usedFor
  .filter((usage) => usage.trim() !== "")
  .map((usage) => `- ${usage}`)
  .join("\n")}
`
  )
  .join("\n")}

## Typography Hierarchy

| Element | Size |
|----------|------|
${design.typography
  .map(
    (item) => `| ${item.element || "-"} | ${item.size || "-"} |`
  )
  .join("\n")}

---
# 4. Component Stylings

## Buttons

${design.buttonStyles
  .map(
    (button) =>
      `- ${button.type || "Unnamed Button"} → ${button.color || "-"}`
  )
  .join("\n")}

States:

${[
  ...new Set(
    design.buttonStyles.flatMap((button) =>
      button.states.filter((state) => state.trim() !== "")
    )
  ),
]
  .map((state) => `- ${state}`)
  .join("\n")}

## Inputs

${design.inputStyles
  .map(
    (input) => `
States:

${input.states
  .filter((state) => state.trim() !== "")
  .map((state) => `- ${state}`)
  .join("\n")}
`
  )
  .join("\n")}

## Cards

${design.cardStyles
  .map(
    (card) => `
${card.features
  .filter((feature) => feature.trim() !== "")
  .map((feature) => `- ${feature}`)
  .join("\n")}
`
  )
  .join("\n")}

## Navigation

${design.navigationStyles
  .map(
    (navigation) => `
${navigation.features
  .filter((feature) => feature.trim() !== "")
  .map((feature) => `- ${feature}`)
  .join("\n")}
`
  )
  .join("\n")}

## Feedback Components

${design.feedbackStyles
  .map(
    (feedback) => `
${feedback.types
  .filter((type) => type.trim() !== "")
  .map((type) => `- ${type}`)
  .join("\n")}
`
  )
  .join("\n")}

---

# 5. Layout Principles

## Grid System

${design.gridSystems
  .filter((grid) => grid.columns.trim() !== "")
  .map((grid) => `- ${grid.columns}`)
  .join("\n")}

## Spacing Scale

| Token | Value |
|--------|-------|
${design.spacingScales
  .map(
    (space) =>
      `| ${space.token || "-"} | ${space.value || "-"} |`
  )
  .join("\n")}

## Layout Philosophy

${design.layoutPhilosophies
  .map(
    (philosophy) =>
      philosophy.points
        .filter((point) => point.trim() !== "")
        .map((point) => `- ${point}`)
        .join("\n")
  )
  .join("\n")}

---

---
# 6. Depth & Elevation

## Elevation Levels

| Level | Usage |
|--------|-------|
${design.elevationLevels
  .map(
    (item) =>
      `| ${item.level || "-"} | ${item.usage || "-"} |`
  )
  .join("\n")}

## Border Radius

| Token | Value |
|--------|-------|
${design.borderRadius
  .map(
    (item) =>
      `| ${item.token || "-"} | ${item.value || "-"} |`
  )
  .join("\n")}

---

---

# 7. Do's and Don'ts

## Do

${design.designGuidelines
  .flatMap((item) => item.doPoints)
  .filter((point) => point.trim() !== "")
  .map((point) => `- ${point}`)
  .join("\n")}


## Don't

${design.designGuidelines
  .flatMap((item) => item.dontPoints)
  .filter((point) => point.trim() !== "")
  .map((point) => `- ${point}`)
  .join("\n")}

---

# 8. Responsive Behavior

## Breakpoints

| Device | Width |
|----------|---------|
${design.responsiveBehavior
  .flatMap((item) => item.breakpoints)
  .map(
    (breakpoint) =>
      `| ${breakpoint.device} | ${breakpoint.width} |`
  )
  .join("\n")}


## Rules

${design.responsiveBehavior
  .flatMap((item) => item.rules)
  .filter((rule) => rule.trim() !== "")
  .map((rule) => `- ${rule}`)
  .join("\n")}


## Collapsing Strategy

${design.responsiveBehavior
  .flatMap((item) => item.collapsingStrategy)
  .filter((strategy) => strategy.trim() !== "")
  .map((strategy) => `- ${strategy}`)
  .join("\n")}

---

# 9. Agent Prompt Guide

## AI Instructions

${design.agentPromptGuide
  .flatMap((item)=>item.instructions)
  .filter((instruction)=>instruction.trim() !== "")
  .map((instruction)=>`- ${instruction}`)
  .join("\n")}

---

  `;
}