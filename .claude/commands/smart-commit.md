---
allowed-tools: Bash(git add:*), Bash(git status:*), Bash(git commit:*), Bash(git diff:*)
description: 差分を分析して関連性でグループ化し、複数のコミットに分けて作成する
---

## Context

- Current git status: !`git status`
- Current git diff (staged and unstaged changes): !`git diff HEAD`
- Current branch: !`git branch --show-current`

## Your task

上記の差分を分析し、関連性のある変更をグループ化して、それぞれ別のコミットとして作成してください。

### グループ化の基準

- 同じ機能・同じドメインに属する変更
- 同じ目的（バグ修正・新機能追加・リファクタリング・設定変更など）
- 依存関係のある変更は同じグループにまとめる

### コミット作成のルール

- 各コミットメッセージは変更内容を端的に表すこと
- コミットは論理的な順序で作成すること（依存するものが先）
- 全ての変更をコミットし、取りこぼしがないようにすること
- ファイルを個別に `git add` してからコミットすること（`git add .` は使わない）
