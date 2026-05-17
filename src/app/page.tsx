const workflowSteps = [
  "上传试卷",
  "AI 解析",
  "人工审核",
  "题库管理",
  "手动组卷",
  "导出 Word",
];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-6xl flex-col justify-center gap-12">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-cinnabar">
            Paperly
          </p>
          <h1 className="text-4xl font-bold leading-tight text-ink sm:text-5xl">
            Paperly 历史题库与智能组卷系统
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
            面向自用后台的历史试卷处理工作台，从 Word 试卷进入系统，到结构化解析、人工审核、题库沉淀和手动组卷，保持每一道题都经过人工确认。
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workflowSteps.map((step, index) => (
            <div
              className="rounded-lg border border-stone-200 bg-white/80 p-5 shadow-sm"
              key={step}
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-jade text-sm font-bold text-white">
                {index + 1}
              </div>
              <h2 className="text-xl font-semibold text-ink">{step}</h2>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
