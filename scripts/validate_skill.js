#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-landing-page-builder",
  "title": "AI Landing Page Builder - Architect high-converting landing page copy, wireframes, and responsive HTML/Tailwind code | Thiết kế bố cục, nội dung thuyết phục và mã giao diện Landing Page chuyển đổi cao",
  "description": "Architect high-converting landing page copy, wireframes, and responsive HTML/Tailwind code. Thiết kế bố cục, nội dung thuyết phục và mã giao diện Landing Page chuyển đổi cao. Target: Founders, Marketers, Developers / Chủ doanh nghiệp, Marketer.",
  "prompts": [
    "English:",
    "Building a new SaaS, digital product, service, or e-commerce landing page from scratch",
    "Rewriting an underperforming hero section, value proposition, or pricing/FAQ block to lift conversion rate"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
