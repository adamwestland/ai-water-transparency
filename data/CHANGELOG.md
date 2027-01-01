# Data Changelog

## 2027-01-01

Quarterly full re-verification of all 15 providers. Every provider's `last_updated` is now 2027-01-01.

Status changes:
- OpenAI `ai_specific_data`: partial → yes. A technical report (published 2026-12-09) gives per-query electricity and onsite water for ChatGPT and Codex in July 2026, plus U.S. water for electricity generation, with methodology — [source](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf)
- Microsoft `per_facility_reporting`: no → partial. Table 15 of the 2026 Environmental Data Fact Sheet (July 2026) publishes FY25 electricity consumption and water withdrawal for 29 locations of Microsoft-owned datacenters at metropolitan-area level. The table was already in the fact sheet at the 2026-10-30 refresh and was missed then — [source](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Data-Fact-Sheet-PDF.pdf)
- Microsoft `ai_specific_data`: no → partial. A post (published 2026-06-15) on a Microsoft research study gives modeled per-query estimates of 0.16 to 0.60 Wh and 0.0 to 0.067 ml of cooling water. These are not measurements of Copilot or OpenAI workloads. The 2026 sustainability report (p. 45) also gives 0.29 Wh of datacenter energy for one Copilot summarization task ([report](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Sustainability-Report-PDF.pdf)) — [source](https://www.microsoft.com/en-us/microsoft-cloud/blog/2026/06/15/scaling-ai-with-8-to-20x-energy-efficiency/)
- Mistral `energy_usage`: yes → no. Correction: the cited lifecycle analysis publishes greenhouse gas emissions, water and resource depletion, but no energy figure — [source](https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai)

Figure and source updates (no status change):
- OpenAI: water, energy, per-facility and water pledge details now use the December 2026 publication in place of the June 2025 CEO blog post — [post](https://openai.com/index/how-much-water-and-electricity-does-ai-use/), [technical report](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf)
- xAI: water pledge detail records that work on the Memphis wastewater recycling plant was reported as resuming in December 2026. Press source; no primary document was reachable — [source](https://www.wsmv.com/2026/12/22/work-resumes-spacexsis-graywater-recycling-plant-southwest-memphis/). Water and energy details reworded to match what the cited page says — [source](https://www.protectouraquifer.org/issues/xai-supercomputer)
- Anthropic: per-facility and water pledge details now cite its data center announcements — [Fluidstack sites](https://www.anthropic.com/news/anthropic-invests-50-billion-in-american-ai-infrastructure), [data center commitments](https://www.anthropic.com/news/covering-electricity-price-increases)
- Mistral: per-facility detail now cites Mistral's own page in place of a page that could not be opened — [source](https://mistral.ai/news/mistral-compute)
- Cohere: per-facility detail now has a source — [Government of Canada statement](https://ised-isde.canada.ca/site/strategic-environmental-assessment/en/strategic-response-fund-cohere-compute-expansion-project-public-statement)
- Perplexity: energy detail no longer names cloud providers that the cited page does not mention — [source](https://aws.amazon.com/solutions/case-studies/perplexity-bedrock-case-study/)

Re-verified with no change to statuses or figures: Google, Amazon, Meta, Alibaba, Baidu, ByteDance, DeepSeek, Tencent.

## 2026-12-01

Monthly change check. No status changes.

Figure and source updates (no status change):
- Meta: 2025 figures from the data tables of the 2026 Sustainability Report (published 2026-11-19): water withdrawal 1,517 million gallons, consumption 790 million gallons (753 from data centers), WUE 0.14 L/kWh, electricity 24.8M MWh, PUE 1.08, 2,906 million gallons of volumetric water restoration benefits. Meta now also publishes water consumption per data center. Units follow the report (million gallons) — [source](https://sustainability.atmeta.com/wp-content/uploads/2026/08/Meta-2026-Sustainability-Report.pdf)
- OpenAI: water pledge detail now cites the National Community Compact (published 2026-11-05), which commits to a water plan per future campus, closed-loop or low-water cooling, and publishing site-level water and electricity use. Status stays partial: no water figures or replenishment pledge yet — [source](https://openai.com/index/setting-new-standard-responsible-ai-infrastructure/)

Re-checked with no new primary source since their last update: Google, Microsoft, Amazon, Anthropic, Perplexity, xAI, Mistral, Cohere, Alibaba, Baidu, ByteDance, DeepSeek, Tencent.

## 2026-10-31

Added 5 providers: Alibaba, Baidu, ByteDance, DeepSeek and Tencent. Dataset now covers 15 providers.

- Alibaba (Qwen): water usage yes, energy usage yes, per-facility no, AI-specific no, water pledge no. FY2026 water consumption 17,464,161 m³, self-built data center WUE 1.198 L/kWh, energy 9,707,757 MWh, self-built PUE 1.187 — [2026 ESG Report](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0618/2026061800880.pdf) (filed 2026-06-18)
- Baidu (ERNIE): water usage yes, energy usage yes, per-facility no, AI-specific no, water pledge no. 2025 water withdrawal 2,183,887.2 tons, consumption 1,547,476.4 tons, self-built data center WUE 1.65, energy 1,273,970.0 MWh, PUE 1.20 — [2025 ESG Report](https://esgs.cdn.bcebos.com/2026/05/17/05/080532d06118abd0b715365f9ae46689.pdf) (published 2026-05-11)
- ByteDance (Doubao): energy usage partial (carbon-free electricity share only, no totals or PUE); all other dimensions no. No sustainability report found — [carbon neutrality update](https://www.bytedance.com/en/newsroom/carbon-neutrality-2030) (updated August 2026), [commitments](https://www.bytedance.com/en/commitments)
- DeepSeek: no on all five dimensions. The DeepSeek-V3 technical report gives training compute in GPU hours but no energy, emissions or water figures — [arXiv:2412.19437](https://arxiv.org/abs/2412.19437)
- Tencent (Hunyuan): water usage yes, energy usage yes, per-facility no, AI-specific no, water pledge partial (20% data center WUE improvement by 2030, no replenishment pledge). 2025 water consumption 12,151,404.1 tonnes, owned data center WUE 1.50 L/kWh, energy 8,715,193.3 MWh, PUE 1.246 — [2025 ESG Report](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0409/2026040901285.pdf) (filed 2026-04-09)

Separately, the change history was added the same day:

- Added `data/history.json`, a log of every disclosure status since each provider was first tracked, reconstructed from the git history of `data/providers.json`. No provider data changed. Statuses as first tracked use the sources cited on 2026-03-22; the four status changes from 2026-10-30 use the sources listed in that entry below.

## 2026-10-30

Refreshed all 10 providers against reports published since March 2026. Every provider's `last_updated` is now 2026-10-30.

Status changes:
- Google `per_facility_reporting`: partial → yes. The 2026 Environmental Report publishes water withdrawal, discharge and consumption for each data center location, plus PUE per facility — [source](https://sustainability.google/reports/google-2026-environmental-report/)
- Amazon `water_usage`: partial → yes. The 2025 AWS Summary reports total AWS data center withdrawal (9.4B liters) and global WUE (0.12 L/kWh) — [source](https://sustainability.aboutamazon.com/2025-aws-summary.pdf)
- Amazon `per_facility_reporting`: no → partial. AWS location fact sheets publish water withdrawal, PUE and WUE by location, not by facility — [source](https://sustainability.aboutamazon.com/aws-sustainability-fact-sheets/aws-fact-sheet-virginia.pdf)
- Meta `ai_specific_data`: no → partial. Llama model cards report training GPU hours, power and emissions; no water or inference data — [source](https://github.com/meta-llama/llama-models/blob/main/models/llama4/MODEL_CARD.md)

Figure and source updates (no status change):
- Google: 2025 water consumption (10.9B gallons), energy (44.0M MWh), PUE (1.09), replenishment (7.7B gallons, ~78%) — [source](https://sustainability.google/reports/google-2026-environmental-report/)
- Microsoft: FY25 water withdrawal/consumption (13,266 / 8,170 ML), energy (37.5M MWh), PUE (1.17), WUE (0.27), replenishment (14.2M m³) — [fact sheet](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/msc/documents/presentations/CSR/2026-Microsoft-Environmental-Data-Fact-Sheet-PDF.pdf), [report](https://www.microsoft.com/en-us/corporate-responsibility/topics/sustainability/report/), [regional efficiency](https://datacenters.microsoft.com/sustainability/efficiency/)
- Amazon: AWS PUE now published (1.14), so the energy detail no longer says PUE is unreported; water positive progress 75% — [source](https://sustainability.aboutamazon.com/2025-aws-summary.pdf), [water page](https://sustainability.aboutamazon.com/natural-resources/water)
- Meta: 2024 figures from the Environmental Data Index (no 2026 report yet). Corrected WUE (0.19, previously listed as ~0.26) and the water pledge detail, which previously described an emissions goal — [source](https://sustainability.atmeta.com/wp-content/uploads/2025/10/Meta_2025-Environmental-Data-Index.pdf), [water goal](https://sustainability.atmeta.com/water/)
- OpenAI: per-query figures now cite the original statement instead of news coverage; water pledge detail rewritten to match the Stargate Community page — [source](https://blog.samaltman.com/the-gentle-singularity)
- xAI: Memphis wastewater plant paused April 2026; company says construction resumes by Q1 2027 — [source](https://www.datacenterdynamics.com/en/news/spacexai-to-restart-work-on-wastewater-treatment-facility-to-serve-memphis-data-centers-by-q1-2027/)
- Anthropic, Perplexity, Cohere, Mistral: re-checked, no new disclosures found

## 2026-03-22 (update)

- Added 4 new providers: OpenAI, xAI, Mistral, Cohere
- OpenAI: partial disclosures via CEO statement (per-query energy/water) — [source](https://www.datacenterdynamics.com/en/news/sam-altman-chatgpt-queries-consume-034-watt-hours-of-electricity-and-0000085-gallons-of-water/)
- xAI: no voluntary disclosures; partial water pledge via Memphis recycling plant — [source](https://www.governing.com/resilience/wastewater-will-cool-this-memphis-data-center)
- Mistral: published ISO 14040/44-compliant lifecycle analysis with per-query water data — [source](https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai)
- Cohere: no disclosures found
- Dataset now covers 10 providers

## 2026-03-22

- Initial dataset: 6 providers ported from waterlens research
- Providers: Google, Microsoft, Amazon, Meta, Anthropic, Perplexity
- All disclosure statuses verified against published sustainability reports
- Sources: See each provider's source_url fields in providers.json
