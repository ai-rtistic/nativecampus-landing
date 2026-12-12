/** 과정 페이지 15개 — 대상별 5 + 주제·도구별 6 + 업종별 2 + 지역 2 (2026-12-04). 순서가 목록 순서다 */
import type { Course } from './types'
import allEmployees from './all-employees'
import newHire from './new-hire'
import jobSpecific from './job-specific'
import leaders from './leaders'
import project from './project'
import aiAgent from './ai-agent'
import claude from './claude'
import chatgpt from './chatgpt'
import vibeCoding from './vibe-coding'
import codex from './codex'
import llmWiki from './llm-wiki'
import manufacturing from './manufacturing'
import finance from './finance'
import busanGyeongnam from './busan-gyeongnam'
import daejeonChungcheong from './daejeon-chungcheong'

export type { Course } from './types'

export const COURSES: Course[] = [allEmployees, newHire, jobSpecific, leaders, project, aiAgent, claude, chatgpt, vibeCoding, codex, llmWiki, manufacturing, finance, busanGyeongnam, daejeonChungcheong]

export const findCourse = (slug: string) => COURSES.find((c) => c.slug === slug)
