import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SafeImage } from '@/src/components/SafeImage';
import { INDUSTRIAL_IMAGES, type ImageAsset } from '@/src/config/company';

interface ConstructionStage {
  step: string;
  title: string;
  summary: string;
  keyActivities: string[];
  image: ImageAsset;
}

const STAGES: ConstructionStage[] = [
  {
    step: '01',
    title: 'Site Preparation',
    summary:
      'Initial clearing, survey alignment, earthworks excavation, and drainage setting out prior to pavement layer installation.',
    keyActivities: [
      'Topographical setting out and corridor clearing',
      'Subgrade excavation and unsuitable material removal',
      'Stormwater culvert and side-drain establishment',
    ],
    image: INDUSTRIAL_IMAGES.civilConstruction,
  },
  {
    step: '02',
    title: 'Road Base Development',
    summary:
      'Placing, watering, grading, and compacting sub-base and crushed-aggregate road base courses to carry traffic loads.',
    keyActivities: [
      'Sub-base and crushed stone base spreading',
      'Moisture conditioning and layer-by-layer compaction',
      'Prime coat preparation prior to asphalt surfacing',
    ],
    image: INDUSTRIAL_IMAGES.bitumenTanker,
  },
  {
    step: '03',
    title: 'Asphalt Paving',
    summary:
      'Applying tack coat where specified and laying hot-mix asphalt binder and wearing courses using calibrated paving machinery.',
    keyActivities: [
      'Bitumen binder and emulsion interlayer application',
      'Continuous hot-mix asphalt placement via paver',
      'Mat thickness and longitudinal joint monitoring',
    ],
    image: INDUSTRIAL_IMAGES.roadHero,
  },
  {
    step: '04',
    title: 'Compaction',
    summary:
      'Rolling freshly placed asphalt with tandem steel-drum and pneumatic rollers to achieve target density and surface evenness.',
    keyActivities: [
      'Breakdown rolling immediately behind the paver',
      'Intermediate and finish rolling for smooth riding quality',
      'Surface level and straightedge verification',
    ],
    image: INDUSTRIAL_IMAGES.asphaltCompaction,
  },
  {
    step: '05',
    title: 'Completion',
    summary:
      'Final shoulder dressing, road markings, signage, and handover inspections aligned with supervising engineer requirements.',
    keyActivities: [
      'Shoulder grading and drainage edge finishing',
      'Road markings, kerbs, and traffic safety furniture',
      'Joint snag inspection and corridor opening',
    ],
    image: INDUSTRIAL_IMAGES.haulageFleet,
  },
];

export function RoadTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeStage = STAGES[selectedIndex];

  return (
    <div className="border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-[#F4F5F7] px-6 py-4 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Educational Guide · Illustrative Sequence
          </p>
          <h3 className="mt-1 font-heading text-xl font-bold text-[#081C2C]">
            Typical Road Construction Stages
          </h3>
        </div>
        <p className="mt-2 text-xs text-[#64748B] sm:mt-0">
          Illustrative engineering overview — not a record of verified AGEROP projects.
        </p>
      </div>

      {/* Interactive Stage Selector Bar */}
      <div
        role="tablist"
        aria-label="Road construction stages"
        className="grid grid-cols-2 border-b border-slate-200 sm:grid-cols-5"
      >
        {STAGES.map((stage, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedIndex(index)}
              className={`flex flex-col items-start border-b-2 px-4 py-3.5 text-left transition-colors duration-150 sm:border-r sm:last:border-r-0 ${
                isActive
                  ? 'border-b-[#F4A900] bg-[#081C2C] text-white'
                  : 'border-b-transparent bg-white text-[#1F2937] hover:bg-[#F4F5F7]'
              }`}
            >
              <span
                className={`font-mono text-xs font-medium tabular-nums ${
                  isActive ? 'text-[#F4A900]' : 'text-[#64748B]'
                }`}
              >
                Stage {stage.step}
              </span>
              <span className="mt-1 font-heading text-sm font-bold whitespace-nowrap">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Split */}
      <motion.div
        key={activeStage.step}
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch"
      >
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B] tabular-nums">
            Stage {activeStage.step} of 05 · Illustrative
          </div>
          <h4 className="mt-2 font-heading text-2xl font-bold text-[#081C2C]">
            {activeStage.title}
          </h4>
          <p className="mt-3 text-base leading-relaxed text-[#1F2937]">
            {activeStage.summary}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-sm text-[#1F2937]">
            {activeStage.keyActivities.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F4A900]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <SafeImage
            src={activeStage.image.src}
            alt={activeStage.image.alt}
            illustrativeLabel={activeStage.image.illustrativeNote}
            aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto"
          />
        </div>
      </motion.div>
    </div>
  );
}
