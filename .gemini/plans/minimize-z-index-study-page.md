# Plan: Minimize z-index on Study Page

The goal of this plan is to remove unnecessary `z-index` values from the `StudyPage` component to avoid potential stacking context conflicts and ensure a cleaner structure, especially since the page is now isolated from the root sidebar.

## Proposed Changes

### 1. `src/app/(study)/study/[courseId]/page.tsx`

#### Header Optimization
Remove `z-10` from the `<header>` element. The header is part of a vertical flex container and doesn't need explicit z-indexing to appear above sibling content in this layout.

#### Video Player Refactoring
Currently, `z-10` is used to stack the play button overlay and bottom info bar over the course image. We will refactor this to use natural DOM stacking:
1.  Move the `<img>` element to be the **first child** within the container.
2.  Remove `z-10` from the subsequent overlay `div`s.
3.  By placing the image first, the overlays will naturally render on top of it without requiring `z-index`.

## Expected Outcome
- The UI will remain visually identical.
- No `z-index` values will be used in the `StudyPage` component, eliminating potential overlapping bugs with future global components like tooltips or notifications.
