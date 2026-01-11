import React, { useState, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  OrbitControls,
  Text,
  Stars,
  ContactShadows,
  PerspectiveCamera,
  MeshDistortMaterial
} from '@react-three/drei'
import * as THREE from 'three'
import {
  Code,
  Bot,
  Layers,
  Terminal,
  Workflow,
  Briefcase,
  X,
  MousePointer2,
  ChevronDown,
  CheckCircle2
} from 'lucide-react'

/* ===================== DATA ===================== */
const portfolioData = {
  profile: {
    // Lấy tên riêng từ file 1
    name: "NAM HUNG", 
    role: "Software & Automation Engineer",
    // Lấy tóm tắt chuyên nghiệp từ file 2
    summary: "Tư duy kỹ thuật tốt, thiên về thực hành & hệ thống. Chuyên gia về Java, Automation workflow & AI Integration với khả năng tự xây dựng sản phẩm thực tế từ ý tưởng đến triển khai.",
    // Giữ lại danh sách ưu điểm từ file 1
    strengths: [
      "Tư duy hệ thống: Chia nhỏ bài toán thành module",
      "Chủ động tự học & tự build project thực tế",
      "Kết hợp đa công nghệ: Backend, Frontend, Blockchain, AI",
      "Kỹ năng Debug & giải quyết vấn đề nhanh"
    ]
  },
  stages: [
    {
      label: "GỐC RỄ", 
      title: "Core Logic & Java", 
      color: "#4d2c19",
      description: "Nền tảng vững chắc về DSA, OOP và logic xử lý backend. Nơi mọi cấu trúc bắt đầu hình thành.",
      details: {
        skills: ["Java (OOP, CRUD)", "DSA (Linked List, Tổ hợp, Xác suất)", "Logic hệ thống", "MS Access Database Design"],
        projects: ["Hệ thống quản lý bán hàng (Access)", "Module cấu trúc dữ liệu Java nâng cao"]
      },
      icon: <Terminal size={24} />
    },
    {
      label: "THÂN CÂY", 
      title: "Web & System Flow", 
      color: "#8B4513",
      description: "Xây dựng hệ thống web ổn định, kết nối dữ liệu và hiểu sâu luồng đi của sản phẩm.",
      details: {
        skills: ["JavaScript / Web API", "React.js Roadmap (Basic to Adv)", "REST API / JSON", "Deploy Vercel / Git"],
        projects: ["Trang Portfolio Web cá nhân", "API Integration Pipeline"]
      },
      icon: <Layers size={24} />
    },
    {
      label: "CÀNH NHÁNH", 
      title: "Blockchain & Automation", 
      color: "#1b5e20",
      description: "Mở rộng năng lực với tự động hóa quy trình n8n và nghiên cứu công nghệ phi tập trung.",
      details: {
        skills: ["n8n Workflow Automation", "Smart Contract (DeFi Concept)", "Chainlink Integration", "Error Handling Pipeline"],
        projects: ["Blockchain PoC Project", "Hệ thống AI Automation bằng n8n"]
      },
      icon: <Workflow size={24} />
    },
    {
      label: "TRÁI NGỌT", 
      title: "AI Integration & Products", 
      color: "#4caf50",
      description: "Ứng dụng AI vào thực tế để tạo ra giá trị và tối ưu hóa năng suất cho người dùng cuối.",
      details: {
        skills: ["AI Image/Video (Veo3, Nano Banana)", "Prompt Engineering", "Tối ưu AI Pipeline", "Tư duy sản phẩm (Product Mindset)"],
        projects: ["AI Content Automation (TikTok/YouTube)", "AI Node Integration Portfolio"]
      },
      icon: <Bot size={24} />
    }
  ]
};

/* ===================== 3D NODE ===================== */
function TreeStage({ position, scale, color, active, label, onClick }) {
  const mesh = useRef()

  useFrame(() => {
    if (!mesh.current) return
    mesh.current.rotation.y += active ? 0.04 : 0.005
    const t = active ? scale * 1.5 : scale
    mesh.current.scale.lerp(new THREE.Vector3(t, t, t), 0.1)
  })

  return (
    <group position={position} onClick={e => { e.stopPropagation(); onClick() }}>
      <Float
        speed={active ? 5 : 2}
        rotationIntensity={0.5}
        floatIntensity={0.5}
      >
        <mesh ref={mesh}>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial
            color={color}
            distort={active ? 0.4 : 0.2}
            speed={active ? 5 : 2}
            emissive={color}
            emissiveIntensity={active ? 1.3 : 0.2}
          />
        </mesh>
      </Float>

      {!active && (
        <Text position={[0, -1.8, 0]} fontSize={0.3} color="white" opacity={0.6}>
          {label}
        </Text>
      )}
    </group>
  )
}


/* ===================== APP ===================== */
export default function App() {
  const [selectedIdx, setSelectedIdx] = useState(null)
  const data = selectedIdx !== null ? portfolioData.stages[selectedIdx] : null

  return (
    <div className="w-full bg-[#020202] text-white selection:bg-green-500/30">

      {/* ================= HERO ================= */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-24 relative">
        <h1 className="text-7xl md:text-9xl font-black italic">
          {portfolioData.profile.name}
        </h1>

        <h2 className="text-2xl md:text-4xl uppercase tracking-widest text-slate-400 mt-4">
          {portfolioData.profile.role}
        </h2>

        <p className="max-w-2xl text-slate-300 mt-10 border-l-4 border-green-500 pl-6 text-lg">
          {portfolioData.profile.summary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 max-w-3xl">
          {portfolioData.profile.strengths.map((s, i) => (
            <div key={i} className="flex items-center gap-3 text-slate-400">
              <CheckCircle2 size={18} className="text-green-500" />
              {s}
            </div>
          ))}
        </div>

        <div className="mt-16 flex items-center gap-3 opacity-50 text-sm italic">
          <ChevronDown className="animate-bounce" />
          Cuộn xuống để khám phá cây phát triển 3D
        </div>
      </section>

      {/* ================= 3D TREE ================= */}
      <section className="h-screen sticky top-0 bg-[#030303] overflow-hidden relative">

        {/* Header overlay */}
        <div
          className={`absolute top-8 left-8 z-20 transition-all duration-700 ${
            selectedIdx !== null ? 'opacity-20 blur-sm' : 'opacity-100'
          }`}
        >
          <h1 className="text-4xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent italic">
            {portfolioData.profile.name}
          </h1>
          <p className="text-xs tracking-[0.3em] uppercase text-slate-500">
            Career Development Tree
          </p>
        </div>

        {/* Hint */}
        {selectedIdx === null && (
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col items-center gap-4 text-slate-500">
              <MousePointer2 size={32} />
              <p className="tracking-[0.4em] text-xs uppercase font-bold">
                Click vào các mốc
              </p>
            </div>
          </div>
        )}

        {/* Modal */}
        {selectedIdx !== null && (
          <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <div className="bg-slate-900/90 border border-white/10 p-8 rounded-[3rem] max-w-3xl w-full relative">
              <button
                onClick={() => setSelectedIdx(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/5 hover:bg-red-500/20 hover:text-red-400"
              >
                <X size={22} />
              </button>

              <div className="flex flex-col md:flex-row gap-8">
                <div className="p-6 bg-green-500/20 text-green-400 rounded-3xl">
                  {data.icon}
                </div>

                <div className="flex-1">
                  <p className="text-xs tracking-[0.3em] text-green-500 uppercase mb-2">
                    Giai đoạn {selectedIdx + 1}
                  </p>
                  <h2 className="text-4xl font-black mb-4">{data.title}</h2>
                  <p className="italic text-slate-300 border-l-4 border-green-500/50 pl-4 mb-8">
                    "{data.description}"
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xs uppercase text-slate-500 mb-3 flex items-center gap-2">
                        <Code size={14} /> Tech stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {data.details.skills.map(s => (
                          <span key={s} className="px-3 py-1 text-xs bg-white/5 rounded-lg">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs uppercase text-slate-500 mb-3 flex items-center gap-2">
                        <Briefcase size={14} /> Projects
                      </h4>
                      <ul className="space-y-2">
                        {data.details.projects.map(p => (
                          <li key={p} className="flex items-center gap-2 text-green-400 text-sm">
                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Canvas */}
        <Canvas
          shadows
          dpr={[1, 2]}
          style={{ pointerEvents: selectedIdx !== null ? 'none' : 'auto' }}
        >
          <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={45} />
          <ambientLight intensity={0.4} />
          <spotLight position={[10, 15, 10]} intensity={2} />
          <Stars count={6000} />

          {portfolioData.stages.map((s, i) => (
            <TreeStage
              key={i}
              position={[(i - 1.5) * 4.4, (i - 1.5) * 0.4, 0]}
              scale={0.8}
              color={s.color}
              label={s.label}
              active={selectedIdx === i}
              onClick={() => setSelectedIdx(i)}
            />
          ))}

          <ContactShadows position={[0, -5, 0]} opacity={0.4} />
          <OrbitControls enableZoom={false} autoRotate={selectedIdx === null} />
        </Canvas>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-20 text-center border-t border-white/5 opacity-40">
        <p className="text-[10px] tracking-[1em] uppercase">
          Engineering • System Thinking • AI
        </p>
      </footer>
    </div>
  )
}

