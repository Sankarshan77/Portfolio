import type { ProjectItem } from '../../data/projects';

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'agesos') {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090B] p-5 font-mono text-xs shadow-inner">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-transparent to-violet-500/10" />

        <div className="relative z-10 mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-indigo-400" />
            <span className="ml-2 text-[11px] text-[#A1A1AA]">agesos-runtime://kernel</span>
          </div>
          <span className="rounded border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 text-[10px] text-indigo-200">
            LOCAL-FIRST OS
          </span>
        </div>

        <div className="relative z-10 space-y-2.5">
          <div className="rounded-lg border border-white/10 bg-[#111115]/90 p-3">
            <p className="mb-2 text-[10px] tracking-wider text-[#71717A] uppercase">
              Autonomous Agents Layer
            </p>
            <div className="grid grid-cols-3 gap-2">
              {['Coding Agent', 'Researcher', 'Workflow'].map((a) => (
                <div
                  key={a}
                  className="rounded border border-white/[0.06] bg-white/[0.03] px-2 py-1.5 text-center text-[10px] text-[#FAFAFA] transition-colors group-hover:border-indigo-400/30"
                >
                  {a}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-indigo-400/35 bg-indigo-500/[0.08] p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[10px] tracking-wider text-indigo-200 uppercase">
                AgesOS Core Runtime
              </p>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {[
                'Agent Scheduler',
                'Memory Manager',
                'Tool Runtime',
                'Permission Engine',
                'Checkpointing',
                'Observability',
              ].map((mod) => (
                <div
                  key={mod}
                  className="rounded border border-indigo-400/20 bg-[#09090B]/85 px-2 py-1.5 text-[10px] text-indigo-100"
                >
                  {mod}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-white/10 bg-[#111115]/90 px-3 py-2 text-[10px] text-[#A1A1AA]">
              <span className="text-[#71717A]">Storage:</span> SQLite + ChromaDB
            </div>
            <div className="rounded-lg border border-white/10 bg-[#111115]/90 px-3 py-2 text-[10px] text-[#A1A1AA]">
              <span className="text-[#71717A]">API:</span> FastAPI + Electron
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'terraform') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] p-4 font-mono text-[11px]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.08] to-transparent" />
        <div className="relative z-10 flex items-center justify-between text-[#71717A]">
          <span>main.tf · vpc.tf</span>
          <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] text-indigo-200">HCL</span>
        </div>
        <div className="relative z-10 space-y-1 text-[11px] leading-relaxed text-[#A1A1AA]">
          <div>
            <span className="text-indigo-300">resource</span> &quot;aws_vpc&quot; &quot;two_tier&quot; &#123;
          </div>
          <div className="pl-4">
            cidr_block = <span className="text-amber-200">&quot;10.0.0.0/16&quot;</span>
          </div>
          <div className="pl-4 text-[#71717A]"># Public Web EC2 + Private DB EC2</div>
          <div>&#125;</div>
        </div>
        <div className="relative z-10 flex items-center gap-2 text-[10px] text-indigo-200/80">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
          <span>VPC · Subnets · IAM · S3 · Security Groups</span>
        </div>
      </div>
    );
  }

  if (type === 'container') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] p-4 font-mono text-[11px]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.08] to-transparent" />
        <div className="relative z-10 flex items-center justify-between text-[#71717A]">
          <span>Dockerfile → Amazon ECR</span>
          <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] text-indigo-200">
            CONTAINER
          </span>
        </div>
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5 py-2">
          {['Flask App', 'Docker Image', 'Amazon ECR', 'AWS'].map((step, i) => (
            <div key={step} className="flex items-center gap-1.5">
              <span className="rounded border border-white/10 bg-[#111115] px-2 py-1 text-[10px] text-[#FAFAFA]">
                {step}
              </span>
              {i < 3 && <span className="text-indigo-400">→</span>}
            </div>
          ))}
        </div>
        <div className="relative z-10 text-[10px] text-[#71717A]">
          WSGI · Telemetry · Health Diagnostics · Logging
        </div>
      </div>
    );
  }

  if (type === 'guardrails') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] p-4 font-mono text-[11px]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.08] to-transparent" />
        <div className="relative z-10 flex items-center justify-between text-[#71717A]">
          <span>RedisGuardrail.java</span>
          <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] text-indigo-200">
            ATOMIC INCR
          </span>
        </div>
        <div className="relative z-10 space-y-1 text-[11px] text-[#A1A1AA]">
          <div>
            <span className="text-indigo-300">Long</span> count = redis.opsForValue().increment(key);
          </div>
          <div>
            <span className="text-indigo-300">if</span> (count &gt; 100) &#123; rollback(); throw LimitExceeded; &#125;
          </div>
        </div>
        <div className="relative z-10 text-[10px] text-[#71717A]">
          Java 17 · Spring Boot · Redis · PostgreSQL · Docker
        </div>
      </div>
    );
  }

  if (type === 'samtagat') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] p-4 font-mono text-[11px]">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.08] to-transparent" />
        <div className="relative z-10 flex items-center justify-between text-[#71717A]">
          <span>app.py · MySQL</span>
          <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] text-indigo-200">
            BACKEND
          </span>
        </div>
        <div className="relative z-10 space-y-1 text-[11px] text-[#A1A1AA]">
          <div>
            <span className="text-indigo-300">app</span> = Flask(__name__)
          </div>
          <div className="text-[#71717A]"># Relational persistence via MySQL</div>
        </div>
        <div className="relative z-10 text-[10px] text-[#71717A]">Python · Flask · MySQL</div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] p-4 font-mono text-[11px]">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.08] to-transparent" />
      <div className="relative z-10 flex items-center justify-between text-[#71717A]">
        <span>main.py · FastAPI</span>
        <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] text-indigo-200">
          REST API
        </span>
      </div>
      <div className="relative z-10 space-y-1 text-[11px] text-[#A1A1AA]">
        <div>@app.post(&quot;/tasks&quot;)</div>
        <div>@app.get(&quot;/tasks&quot;) · @app.delete(&quot;/tasks/&#123;id&#125;&quot;)</div>
      </div>
      <div className="relative z-10 text-[10px] text-[#71717A]">
        FastAPI · PostgreSQL · JavaScript
      </div>
    </div>
  );
}
