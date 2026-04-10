"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Brain,
  Shield,
  FileText,
  Database,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Users,
  Target,
  BarChart3,
  Sparkles,
  Search,
  Menu,
  Activity,
  Globe,
  MessageSquare,
  User,
  LogOut,
  Settings,
  Rss,
  Wifi,
  Info,
  HelpCircle,
  Link2,
  Lock,
  Zap,
  Layers,
  Type,
  BookOpen,
  GitCompare,
  FileSearch,
  ImageIcon,
  PieChart,
  Video,
  Wand2,
  AlignLeft,
  Workflow,
  Cloud,
  Trophy,
  Calendar,
  Edit3,
  Copy,
  Download,
  Share2,
  RefreshCw,
  Hash,
  Lightbulb,
  Save,
} from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

export default function AiJournalismDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeSection, setActiveSection] = useState("news-intelligence")
  const [newsText, setNewsText] = useState("")
  const [verificationResult, setVerificationResult] = useState<"true" | "doubtful" | "misleading" | null>(null)
  const [linkUrl, setLinkUrl] = useState("")
  const [linkVerificationResult, setLinkVerificationResult] = useState<"correct" | "fake" | "unknown" | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isVerifyingLink, setIsVerifyingLink] = useState(false)
  const [generatedContent, setGeneratedContent] = useState("")
  const [contentStyle, setContentStyle] = useState("formal")
  const [systemLogs, setSystemLogs] = useState<Array<{ time: string; action: string; model: string; status: string }>>([
    { time: "14:23:45", action: "تحليل نص إخباري", model: "BERT", status: "نجح" },
    { time: "14:23:12", action: "كشف الأخبار الزائفة", model: "FakeNews-Detector", status: "نجح" },
    { time: "14:22:58", action: "تصنيف الموضوع", model: "GPT-4", status: "نجح" },
  ])
  const [editorContent, setEditorContent] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      const actions = ["تحليل نص إخباري", "كشف الأخبار الزائفة", "تصنيف الموضوع", "توليد عنوان", "تحليل المشاعر"]
      const models = ["BERT", "GPT-4", "FakeNews-Detector", "Transformer", "LSTM"]
      const newLog = {
        time: new Date().toLocaleTimeString("en-US", { hour12: false }), // Changed to en-US for Latin numerals
        action: actions[Math.floor(Math.random() * actions.length)],
        model: models[Math.floor(Math.random() * models.length)],
        status: "نجح",
      }
      setSystemLogs((prev) => [newLog, ...prev.slice(0, 4)])
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [userInfo, setUserInfo] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    phone: "",
    email: "",
    idCard: null as File | null,
    affiliation: "",
    purpose: "",
  })

  const [showVerificationCodeDialog, setShowVerificationCodeDialog] = useState(false)
  const [verificationEmail, setVerificationEmail] = useState("")
  const [verificationCode, setVerificationCode] = useState("")
  const [isCodeVerified, setIsCodeVerified] = useState(false)
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("ar")
  const [activeSessions] = useState([
    { id: 1, device: "Chrome on Windows", location: "Algiers", lastActive: "now", current: true }, // Converted Arabic numerals to Latin
    { id: 2, device: "Safari on iPhone", location: "Oran", lastActive: "2 hours ago", current: false }, // Converted Arabic numerals to Latin
  ])

  const navItems = [
    { id: "news-intelligence", label: "الذكاء الإخباري", icon: Brain },
    { id: "fact-checking", label: "التحقق من الأخبار", icon: Shield },
    { id: "content-gen", label: "توليد المحتوى", icon: FileText },
    { id: "data-lab", label: "مختبر البيانات", icon: Database },
    { id: "impact-analytics", label: "تحليل التأثير", icon: TrendingUp },
    { id: "model-registry", label: "سجل النماذج", icon: Activity },
    { id: "settings", label: "الإعدادات", icon: Settings },
  ]

  const trendData = [
    { time: "00:00", events: 45, sources: 12 },
    { time: "04:00", events: 52, sources: 15 },
    { time: "08:00", events: 78, sources: 24 },
    { time: "12:00", events: 94, sources: 31 },
    { time: "16:00", events: 88, sources: 28 },
    { time: "20:00", events: 67, sources: 19 },
  ]

  const sourceDistribution = [
    { name: "Verified Media", value: 45, color: "#0000FF" },
    { name: "Social Media", value: 30, color: "#4169E1" },
    { name: "Official Sources", value: 20, color: "#6495ED" },
    { name: "Other", value: 5, color: "#87CEEB" },
  ]

  const engagementData = [
    { platform: "Website", views: 45000, engagement: 3200 },
    { platform: "Social", views: 89000, engagement: 7800 },
    { platform: "Mobile", views: 67000, engagement: 5100 },
    { platform: "Newsletter", views: 23000, engagement: 1900 },
  ]

  const handleVerification = () => {
    setIsAnalyzing(true)
    setVerificationResult(null)

    setTimeout(() => {
      const keywords = newsText.toLowerCase()
      if (keywords.includes("fake") || keywords.includes("misleading") || keywords.includes("false")) {
        setVerificationResult("misleading")
      } else if (keywords.includes("unverified") || keywords.includes("doubtful") || keywords.includes("unknown")) {
        setVerificationResult("doubtful")
      } else {
        setVerificationResult("true")
      }
      setIsAnalyzing(false)
    }, 2000)
  }

  const handleLinkVerification = () => {
    setIsVerifyingLink(true)
    setLinkVerificationResult(null)

    setTimeout(() => {
      // Simulate analysis based on URL patterns
      if (linkUrl.includes("facebook") || linkUrl.includes("twitter") || linkUrl.includes("youtube")) {
        // Random result for social media
        const results: ("correct" | "fake" | "unknown")[] = ["correct", "fake", "unknown"]
        setLinkVerificationResult(results[Math.floor(Math.random() * results.length)])
      } else if (linkUrl.includes("aps.dz") || linkUrl.includes("gov")) {
        setLinkVerificationResult("correct")
      } else {
        setLinkVerificationResult("unknown")
      }
      setIsVerifyingLink(false)
    }, 2500)
  }

  const handleGenerate = (style: string) => {
    const headlines = {
      formal: "تعلن الوزارة عن مبادرة جديدة لتنمية الشباب: تحليل شامل للآثار السياسية والاجتماعية",
      social: "🚀 أخبار مثيرة! برامج شبابية جديدة تنطلق هذا الشهر - إليك ما تحتاج لمعرفته!",
      brief: "إطلاق مبادرة شبابية: التفاصيل الأساسية والجدول الزمني للبرامج التنموية الجديدة",
    }
    setGeneratedContent(headlines[style as keyof typeof headlines] || "")
  }

  const handleRegister = () => {
    if (
      userInfo.firstName &&
      userInfo.lastName &&
      userInfo.dateOfBirth &&
      userInfo.phone &&
      userInfo.email &&
      userInfo.idCard &&
      userInfo.affiliation &&
      userInfo.purpose
    ) {
      alert("تم إرسال طلبك للمراجعة من قبل السلطات المختصة. سيتم تفعيل حسابك بعد الموافقة.")
      setShowAuthDialog(false)
      // In a real scenario, this would wait for approval
      setTimeout(() => {
        setIsLoggedIn(true)
      }, 1000)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserInfo({
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      phone: "",
      email: "",
      idCard: null,
      affiliation: "",
      purpose: "",
    })
  }

  const requiresAuth = (section: string) => {
    return section === "fact-checking" || section === "content-gen"
  }

  const handleSectionChange = (sectionId: string) => {
    if (requiresAuth(sectionId) && !isLoggedIn) {
      setShowAuthDialog(true)
    } else {
      setActiveSection(sectionId)
    }
  }

  const handleSendVerificationCode = () => {
    // Simulate sending verification code
    setShowVerificationCodeDialog(true)
    setTimeout(() => {
      alert("تم إرسال رمز التحقق إلى بريدك الإلكتروني")
    }, 500)
  }

  const handleVerifyCode = () => {
    // Simulate code verification
    if (verificationCode === "123456") {
      setIsCodeVerified(true)
      alert("تم التحقق من الرمز بنجاح")
    } else {
      alert("رمز التحقق غير صحيح")
    }
  }

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert("كلمات المرور غير متطابقة")
      return
    }
    if (newPassword.length < 8) {
      alert("يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل")
      return
    }
    alert("تم تغيير كلمة المرور بنجاح")
    setIsCodeVerified(false)
    setVerificationEmail("")
    setVerificationCode("")
    setNewPassword("")
    setConfirmPassword("")
  }

  const handleLogoutAllDevices = () => {
    if (confirm("هل أنت متأكد من تسجيل الخروج من جميع الأجهزة؟")) {
      alert("تم تسجيل الخروج من جميع الأجهزة بنجاح")
    }
  }

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang)
    // In a real app, this would trigger a full UI language change
    alert(`تم تغيير اللغة إلى: ${lang === "ar" ? "العربية" : lang === "fr" ? "Français" : "English"}`)
  }

  return (
    <div
      className="flex h-screen bg-gradient-to-br from-[#0000FF]/95 via-[#0a0a2e] to-[#000033] overflow-hidden"
      dir="rtl"
    >
      {/* Sidebar with glassmorphism */}
      <aside
        className={`${sidebarOpen ? "w-64" : "w-16"} transition-all duration-300 bg-white/5 backdrop-blur-xl text-white flex flex-col border-r border-white/10 shadow-2xl`}
      >
        <div className="p-4 border-b border-white/20">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-yellow-400 drop-shadow-glow" />
                <span className="font-bold text-sm">سند AI</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-white/10 transition-all hover:scale-110"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 py-4">
          <nav className="space-y-1 px-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => handleSectionChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-300 ${
                    activeSection === item.id
                      ? "bg-white/20 backdrop-blur-sm text-white shadow-lg scale-105"
                      : "text-white/70 hover:bg-white/10 hover:text-white hover:scale-105 hover:shadow-md"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              )
            })}
          </nav>
        </ScrollArea>

        {/* Ethical Guardrail with glassmorphism */}
        {sidebarOpen && (
          <div className="p-4 border-t border-white/20 bg-white/5 backdrop-blur-md">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/80">
                <Shield className="h-4 w-4 text-orange-400" />
                <span>الإطار الأخلاقي</span>
              </div>
              <div className="space-y-1 text-xs text-white/70">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-green-400" />
                  <span>التدخل البشري</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-green-400" />
                  <span>الأخلاقيات المهنية</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-green-400" />
                  <span>الشفافية أولاً</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white/10 backdrop-blur-xl border-b border-white/20 px-6 py-4 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="h-16 w-16 flex items-center justify-center rounded-full overflow-hidden"
                  style={{ backgroundColor: "#0000FF" }}
                >
                  <img src="/images/image.png" alt="شعار سند AI" className="h-full w-full object-cover" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white drop-shadow-lg">منصة سند AI للصحافة الذكية</h1>
                  <p className="text-xs text-white/80">وزارة الاتصال • سلطة ضبط السمعي والبصري • سلطة ضبط الصحافة</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className="text-xs font-medium border-green-400 text-green-400 gap-1.5 bg-green-400/10 backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2 ml-1">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                </span>
                متصل ببث وكالة الأنباء الجزائرية
              </Badge>
              <Badge
                variant="outline"
                className="text-xs font-medium border-yellow-400 text-yellow-400 bg-yellow-400/10 backdrop-blur-sm"
              >
                <Activity className="h-3 w-3 mr-1" />
                النظام نشط
              </Badge>
              <Badge variant="secondary" className="text-xs bg-white/10 text-white backdrop-blur-sm">
                نسخة تجريبية 1.0
              </Badge>

              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      className="rounded-full border-yellow-400 hover:bg-yellow-400/20 bg-yellow-400/10 backdrop-blur-sm transition-all hover:scale-110"
                    >
                      <User className="h-5 w-5 text-yellow-400" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-white/10 backdrop-blur-lg border-white/20">
                    <DropdownMenuLabel className="text-right">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium text-white">
                          {userInfo.firstName} {userInfo.lastName}
                        </p>
                        <p className="text-xs text-white/70">{userInfo.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-white/20" />
                    <DropdownMenuItem className="justify-end cursor-pointer text-white hover:bg-white/15">
                      <Settings className="ml-2 h-4 w-4" />
                      <span>الإعدادات</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="justify-end cursor-pointer text-red-500 hover:bg-red-500/15"
                      onClick={handleLogout}
                    >
                      <LogOut className="ml-2 h-4 w-4" />
                      <span>تسجيل الخروج</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
                  <DialogTrigger asChild>
                    <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold gap-2 shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105">
                      <User className="h-4 w-4" />
                      حساب المستخدم
                    </Button>
                  </DialogTrigger>
                  <DialogContent
                    className="sm:max-w-2xl max-h-[90vh] overflow-y-auto bg-white/5 backdrop-blur-lg border-white/20"
                    dir="rtl"
                  >
                    <DialogHeader>
                      <DialogTitle className="text-right text-xl text-white">إنشاء حساب صحفي</DialogTitle>
                      <DialogDescription className="text-right text-white/80">
                        يجب على الصحفيين إنشاء حساب للوصول إلى أدوات "توليد المحتوى بالذكاء الاصطناعي" و"التحقق من
                        الحقائق". سيتم مراجعة طلبك من قبل وزارة الاتصال.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      {/* Name Fields */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName" className="text-right block text-white/80">
                            الاسم <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="firstName"
                            placeholder="أدخل الاسم الأول"
                            value={userInfo.firstName}
                            onChange={(e) => setUserInfo({ ...userInfo, firstName: e.target.value })}
                            className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName" className="text-right block text-white/80">
                            اللقب <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="lastName"
                            placeholder="أدخل اللقب"
                            value={userInfo.lastName}
                            onChange={(e) => setUserInfo({ ...userInfo, lastName: e.target.value })}
                            className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                          />
                        </div>
                      </div>

                      {/* Date of Birth */}
                      <div className="space-y-2">
                        <Label htmlFor="dateOfBirth" className="text-right block text-white/80">
                          تاريخ الميلاد <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={userInfo.dateOfBirth}
                          onChange={(e) => setUserInfo({ ...userInfo, dateOfBirth: e.target.value })}
                          className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                        />
                      </div>

                      {/* Phone Number */}
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-right block text-white/80">
                          رقم الهاتف <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+213 XXX XXX XXX"
                          value={userInfo.phone}
                          onChange={(e) => setUserInfo({ ...userInfo, phone: e.target.value })}
                          className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                          dir="ltr"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-right block text-white/80">
                          البريد الإلكتروني <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="example@ministry.gov.dz"
                          value={userInfo.email}
                          onChange={(e) => setUserInfo({ ...userInfo, email: e.target.value })}
                          className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                        />
                      </div>

                      {/* ID Card Upload */}
                      <div className="space-y-2">
                        <Label htmlFor="idCard" className="text-right block text-white/80">
                          صورة بطاقة الهوية الشخصية <span className="text-red-500">*</span>
                        </Label>
                        <div className="border-2 border-dashed border-white/30 rounded-lg p-4 hover:border-yellow-400 transition-colors">
                          <Input
                            id="idCard"
                            type="file"
                            accept="image/*,.pdf"
                            onChange={(e) => setUserInfo({ ...userInfo, idCard: e.target.files?.[0] || null })}
                            className="text-right file:text-white/70 file:bg-transparent file:border-0 file:cursor-pointer"
                          />
                          {userInfo.idCard && (
                            <p className="text-sm text-green-400 mt-2 text-right">تم تحميل: {userInfo.idCard.name}</p>
                          )}
                        </div>
                        <p className="text-xs text-white/60 text-right">
                          يرجى تحميل صورة واضحة لبطاقة الهوية الوطنية (PNG, JPG, PDF)
                        </p>
                      </div>

                      {/* Affiliation */}
                      <div className="space-y-2">
                        <Label htmlFor="affiliation" className="text-right block text-white/80">
                          جهة العمل أو الدراسة <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="affiliation"
                          placeholder="اسم القناة أو الصحيفة"
                          value={userInfo.affiliation}
                          onChange={(e) => setUserInfo({ ...userInfo, affiliation: e.target.value })}
                          className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                        />
                        <p className="text-xs text-blue-300 p-2 rounded bg-blue-500/10">
                          📚 بالنسبة للطلبة، يرجى كتابة اسم الجامعة
                        </p>
                      </div>

                      {/* Purpose of Joining */}
                      <div className="space-y-2">
                        <Label htmlFor="purpose" className="text-right block text-white/80">
                          الهدف من الانضمام <span className="text-red-500">*</span>
                        </Label>
                        <textarea
                          id="purpose"
                          placeholder="اشرح أهدافك من استخدام منصة سند AI..."
                          value={userInfo.purpose}
                          onChange={(e) => setUserInfo({ ...userInfo, purpose: e.target.value })}
                          className="w-full min-h-[100px] text-right p-3 border bg-white/5 border-white/20 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                          dir="rtl"
                        />
                        <p className="text-xs text-white/60 text-right">الحد الأدنى: 50 حرفًا | الحد الأقصى: 500 حرف</p>
                      </div>

                      {/* Official Notice */}
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 backdrop-blur-sm">
                        <div className="flex items-start gap-3">
                          <Shield className="h-5 w-5 text-blue-300 flex-shrink-0 mt-0.5" />
                          <div className="text-right text-sm text-blue-100">
                            <p className="font-semibold mb-1">إشعار رسمي</p>
                            <p>
                              سيتم مراجعة طلبك من قبل وزارة الاتصال والسلطات التنظيمية. ستتلقى إشعارًا بالموافقة عبر
                              البريد الإلكتروني خلال 48-72 ساعة.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button
                        onClick={handleRegister}
                        className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                        disabled={
                          !userInfo.firstName ||
                          !userInfo.lastName ||
                          !userInfo.dateOfBirth ||
                          !userInfo.phone ||
                          !userInfo.email ||
                          !userInfo.idCard ||
                          !userInfo.affiliation ||
                          !userInfo.purpose ||
                          userInfo.purpose.length < 50
                        }
                      >
                        إرسال للمراجعة
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setShowAuthDialog(false)}
                        className="flex-1 border-white/30 text-white hover:bg-white/10"
                      >
                        إلغاء
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {activeSection === "news-intelligence" && (
              <>
                <Card className="overflow-hidden border-white/20 mb-6 bg-white/5 backdrop-blur-xl shadow-2xl hover:shadow-yellow-500/20 transition-all duration-300">
                  <div className="relative h-80">
                    <img
                      src="/modern-high-tech-newsroom-journalists-collaboratin.jpg"
                      alt="صحفيون في غرفة أخبار تقنية حديثة"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                    <div className="absolute bottom-0 right-0 left-0 p-8">
                      <div className="max-w-3xl">
                        <Badge className="bg-white text-blue-600 mb-3 text-sm backdrop-blur-sm">
                          الذكاء الاصطناعي في الصحافة
                        </Badge>
                        <h2 className="text-4xl font-bold text-white mb-3 text-balance drop-shadow-lg">
                          مستقبل الصحافة بتقنيات الذكاء الاصطناعي المتقدمة
                        </h2>
                        <p className="text-white/90 text-lg text-pretty leading-relaxed drop-shadow-sm">
                          منصة سند AI تجمع بين الذكاء الاصطناعي والخبرة البشرية لتقديم صحافة دقيقة وموثوقة. استخدم أدوات
                          التحقق من الحقائق وتوليد المحتوى المدعومة بأحدث نماذج اللغة الكبيرة.
                        </p>
                        {!isLoggedIn && (
                          <Button
                            onClick={() => setShowAuthDialog(true)}
                            size="lg"
                            className="mt-6 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                          >
                            <User className="h-5 w-5" />
                            ابدأ الآن - سجل حساب صحفي
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-white">
                          <Wifi className="h-5 w-5 text-yellow-400" />
                          حالة تدفق البيانات
                        </CardTitle>
                        <CardDescription className="text-white/70">
                          اتصالات مباشرة بالمصادر الرسمية والجهات الرقابية
                        </CardDescription>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs font-medium border-green-400 text-green-400 gap-1.5 bg-green-400/10 backdrop-blur-sm"
                      >
                        <span className="relative flex h-2 w-2 ml-1">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                        </span>
                        متصل
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* APS - Primary Data Source */}
                      <Card className="border-2 border-white/30 bg-white/10 backdrop-blur-lg shadow-lg hover:shadow-yellow-500/30 hover:scale-105 transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="h-10 w-10 rounded-full bg-yellow-500 flex items-center justify-center shadow-md shadow-yellow-500/30">
                                <Rss className="h-5 w-5 text-white" />
                              </div>
                              <div>
                                <h4 className="font-bold text-sm text-white">وكالة الأنباء الجزائرية</h4>
                                <p className="text-xs text-white/70">APS - المصدر الأساسي</p>
                              </div>
                            </div>
                            <CheckCircle2 className="h-5 w-5 text-green-400" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">معدل التدفق</span>
                              <Badge variant="secondary" className="text-xs bg-white/10 text-white backdrop-blur-sm">
                                247 خبر/ساعة
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">آخر تحديث</span>
                              <span className="font-mono text-yellow-400">منذ 2 دقائق</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">الموثوقية</span>
                              <span className="text-green-400 font-semibold">100%</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* AVRA */}
                      <Card className="border-2 border-white/30 bg-white/10 backdrop-blur-lg shadow-lg hover:shadow-blue-400/30 hover:scale-105 transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="h-10 w-10 rounded-full bg-blue-400 flex items-center justify-center shadow-md shadow-blue-400/30">
                                <Shield className="h-5 w-5 text-white" />
                              </div>
                              <div>
                                <h4 className="font-bold text-sm text-white text-balance">سلطة ضبط السمعي البصري</h4>
                                <p className="text-xs text-white/70">AVRA</p>
                              </div>
                            </div>
                            <CheckCircle2 className="h-5 w-5 text-green-400" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">قاعدة البيانات</span>
                              <Badge variant="secondary" className="text-xs bg-white/10 text-white backdrop-blur-sm">
                                متصلة
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">آخر تحديث</span>
                              <span className="font-mono text-blue-400">منذ 5 دقائق</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">حالة المزامنة</span>
                              <span className="text-green-400 font-semibold">نشطة</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Press Authority */}
                      <Card className="border-2 border-white/30 bg-white/10 backdrop-blur-lg shadow-lg hover:shadow-purple-400/30 hover:scale-105 transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div className="h-10 w-10 rounded-full bg-purple-400 flex items-center justify-center shadow-md shadow-purple-400/30">
                                <FileText className="h-5 w-5 text-white" />
                              </div>
                              <div>
                                <h4 className="font-bold text-sm text-white text-balance leading-tight">
                                  سلطة ضبط الصحافة المكتوبة
                                </h4>
                                <p className="text-xs text-white/70">والإلكترونية</p>
                              </div>
                            </div>
                            <CheckCircle2 className="h-5 w-5 text-green-400" />
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">قاعدة البيانات</span>
                              <Badge variant="secondary" className="text-xs bg-white/10 text-white backdrop-blur-sm">
                                متصلة
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">آخر تحديث</span>
                              <span className="font-mono text-purple-400">منذ 8 دقائق</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/70">حالة المزامنة</span>
                              <span className="text-green-400 font-semibold">نشطة</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg backdrop-blur-sm">
                      <div className="flex items-start gap-3">
                        <Info className="h-5 w-5 text-blue-300 mt-0.5 shrink-0" />
                        <div className="space-y-1">
                          <h4 className="font-semibold text-sm text-white">منصة رسمية تحت إشراف وزارة الاتصال</h4>
                          <p className="text-xs text-white/70 leading-relaxed">
                            تعمل منصة سند AI تحت الإشراف المباشر لوزارة الاتصال بالتعاون مع سلطة ضبط السمعي والبصري
                            وسلطة ضبط الصحافة المكتوبة والإلكترونية. جميع البيانات المستخدمة في المنصة مستمدة من مصادر
                            رسمية معتمدة بما في ذلك وكالة الأنباء الجزائرية (APS) لضمان أقصى درجات المصداقية والدقة في
                            المحتوى الصحفي.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Performance Metrics with glassmorphism */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-l-4 border-l-yellow-400 bg-white/10 backdrop-blur-xl shadow-lg hover:shadow-yellow-400/30 hover:scale-105 transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-white/80">درجة الثقة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-yellow-400">92.4</span>
                    <span className="text-sm text-white/70">/ 100</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-xs text-green-400">
                    <TrendingUp className="h-3 w-3" />
                    <span>+2.3% من الأسبوع الماضي</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-400 bg-white/10 backdrop-blur-xl shadow-lg hover:shadow-emerald-400/30 hover:scale-105 transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-white/80">إجمالي الوصول</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-emerald-400">248 ألف</span>
                    <span className="text-sm text-white/70">قارئ</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-xs text-green-400">
                    <Users className="h-3 w-3" />
                    <span>+18% هذا الشهر</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-400 bg-white/10 backdrop-blur-xl shadow-lg hover:shadow-purple-400/30 hover:scale-105 transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-white/80">تفاعل الجمهور</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-purple-400">67.8%</span>
                    <span className="text-sm text-white/70">معدل متوسط</span>
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-xs text-green-400">
                    <Target className="h-3 w-3" />
                    <span>أعلى من المعدل الصناعي</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Activity className="h-4 w-4 text-yellow-400" />
                    سجل النظام الحي
                  </CardTitle>
                  <Badge
                    variant="outline"
                    className="text-xs border-green-400 text-green-400 gap-1 px-2 py-1 bg-green-400/10 backdrop-blur-sm"
                  >
                    <span className="relative flex h-2 w-2 ml-1">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                    </span>
                    نشط
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {systemLogs.map((log, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs p-2 rounded-md bg-white/5 border border-white/15 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-3 text-white/80" dir="ltr">
                        <span className="font-mono text-white/60">{log.time}</span>
                        <span className="font-medium" dir="rtl">
                          {log.action}
                        </span>
                        <Badge variant="secondary" className="text-xs bg-white/10 text-white backdrop-blur-sm">
                          {log.model}
                        </Badge>
                      </div>
                      <Badge className="bg-green-500 text-xs"> {log.status} </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Fact-Checking Section with premium styling */}
            {activeSection === "fact-checking" && (
              <div className="space-y-6">
                <Card className="border-white/20 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl shadow-2xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2 text-2xl text-white drop-shadow-lg">
                          <Shield className="h-6 w-6 text-yellow-400" />
                          التحقق من الأخبار
                        </CardTitle>
                        <CardDescription className="text-white/70 text-base mt-2">
                          نظام متقدم للتحقق من مصداقية الأخبار ودقة المعلومات باستخدام الذكاء الاصطناعي
                        </CardDescription>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs border-yellow-400 text-yellow-400 gap-1 px-3 py-1 bg-yellow-400/10 backdrop-blur-sm"
                      >
                        <Brain className="h-3 w-3" />
                        BERT + Fake News Detection
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* Text Analysis */}
                  <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white">
                        <FileText className="h-5 w-5 text-emerald-400" />
                        تحليل المحتوى النصي
                      </CardTitle>
                      <CardDescription className="text-white/70">
                        قم بلصق نص المقال الإخباري الكامل للتحقق من مصداقيته
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-white/80">نص الخبر:</label>
                        <Textarea
                          placeholder="الصق المقال الإخباري أو الادعاء هنا للتحليل الشامل..."
                          className="min-h-[200px] resize-none bg-white/5 border-white/20 text-white placeholder:text-white/40"
                          value={newsText}
                          onChange={(e) => setNewsText(e.target.value)}
                        />
                        <p className="text-xs text-white/60 mt-1">{newsText.length} حرف</p>
                      </div>
                      <Button
                        onClick={handleVerification}
                        className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                        disabled={!newsText.trim() || isAnalyzing}
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="h-4 w-4 mr-2 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            جاري التحليل...
                          </>
                        ) : (
                          <>
                            <Search className="h-4 w-4 mr-2" />
                            تحليل المحتوى
                          </>
                        )}
                      </Button>

                      {/* Text Analysis Results */}
                      {verificationResult && (
                        <div className="mt-6 space-y-3">
                          <h4 className="font-semibold text-sm text-white">نتيجة التحليل:</h4>

                          {verificationResult === "true" && (
                            <div className="p-4 rounded-lg bg-green-500/10 border-2 border-green-400 backdrop-blur-sm">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 shadow-md shadow-green-400/30">
                                  <CheckCircle2 className="h-7 w-7 text-white" />
                                </div>
                                <div className="flex-1">
                                  <Badge className="bg-green-500 hover:bg-green-600 mb-2 backdrop-blur-sm">
                                    خبر صحيح
                                  </Badge>
                                  <p className="text-sm text-green-300 font-medium">
                                    المحتوى موثوق ومدعوم بمصادر رسمية. تم التحقق من دقة المعلومات.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {verificationResult === "doubtful" && (
                            <div className="p-4 rounded-lg bg-blue-500/10 border-2 border-blue-400 backdrop-blur-sm">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-blue-400 flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-400/30">
                                  <HelpCircle className="h-7 w-7 text-white" />
                                </div>
                                <div className="flex-1">
                                  <Badge className="bg-blue-500 hover:bg-blue-600 mb-2 backdrop-blur-sm">
                                    مجهول المصدر
                                  </Badge>
                                  <p className="text-sm text-blue-300 font-medium">
                                    لم يتم التحقق من المصدر. يُنصح بالتدقيق اليدوي قبل النشر.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {verificationResult === "misleading" && (
                            <div className="p-4 rounded-lg bg-red-500/10 border-2 border-red-400 backdrop-blur-sm">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-red-400 flex items-center justify-center flex-shrink-0 shadow-md shadow-red-400/30">
                                  <XCircle className="h-7 w-7 text-white" />
                                </div>
                                <div className="flex-1">
                                  <Badge className="bg-red-500 hover:bg-red-600 mb-2 backdrop-blur-sm">خبر خاطئ</Badge>
                                  <p className="text-sm text-red-300 font-medium">
                                    المحتوى يحتوي على معلومات مضللة أو غير دقيقة. لا يُنصح بالنشر.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Link Analysis */}
                  <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-white">
                        <Link2 className="h-5 w-5 text-purple-400" />
                        تحليل الروابط والفيديو
                      </CardTitle>
                      <CardDescription className="text-white/70">تحقق من مصداقية المنشورات والفيديوهات</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-white/80">رابط المحتوى:</label>
                        <div className="relative">
                          <Link2 className="absolute right-3 top-3 h-4 w-4 text-white/50" />
                          <Input
                            type="url"
                            placeholder="https://example.com/news-article"
                            className="pr-10 bg-white/5 border-white/20 text-white placeholder:text-white/40"
                            value={linkUrl}
                            onChange={(e) => setLinkUrl(e.target.value)}
                          />
                        </div>
                        <p className="text-xs text-white/60 mt-2">يدعم: Facebook, Twitter, YouTube, مواقع الأخبار</p>
                      </div>

                      <Button
                        onClick={handleLinkVerification}
                        className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                        disabled={!linkUrl.trim() || isAnalyzing}
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="h-4 w-4 mr-2 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            جاري التحقق من الرابط...
                          </>
                        ) : (
                          <>
                            <Shield className="h-4 w-4 mr-2" />
                            التحقق من الرابط
                          </>
                        )}
                      </Button>

                      {/* Link Analysis Results */}
                      {linkVerificationResult && (
                        <div className="mt-6 space-y-3">
                          <h4 className="font-semibold text-sm text-white">نتيجة تحليل الرابط:</h4>

                          {linkVerificationResult === "correct" && (
                            <div className="p-4 rounded-lg bg-green-500/10 border-2 border-green-400 backdrop-blur-sm">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 shadow-md shadow-green-400/30">
                                  <CheckCircle2 className="h-7 w-7 text-white" />
                                </div>
                                <div className="flex-1">
                                  <Badge className="bg-green-500 hover:bg-green-600 mb-2 backdrop-blur-sm">
                                    مصدر موثوق
                                  </Badge>
                                  <p className="text-sm text-green-300 font-medium">
                                    الرابط يشير إلى مصدر معتمد وموثوق. تم التحقق من صحة المحتوى.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {linkVerificationResult === "unknown" && (
                            <div className="p-4 rounded-lg bg-blue-500/10 border-2 border-blue-400 backdrop-blur-sm">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-blue-400 flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-400/30">
                                  <HelpCircle className="h-7 w-7 text-white" />
                                </div>
                                <div className="flex-1">
                                  <Badge className="bg-blue-500 hover:bg-blue-600 mb-2 backdrop-blur-sm">
                                    مجهول المصدر
                                  </Badge>
                                  <p className="text-sm text-blue-300 font-medium">
                                    لا يمكن التحقق من مصداقية المصدر. يُنصح بمراجعة يدوية قبل الاستخدام.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {linkVerificationResult === "fake" && (
                            <div className="p-4 rounded-lg bg-red-500/10 border-2 border-red-400 backdrop-blur-sm">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-red-400 flex items-center justify-center flex-shrink-0 shadow-md shadow-red-400/30">
                                  <XCircle className="h-7 w-7 text-white" />
                                </div>
                                <div className="flex-1">
                                  <Badge className="bg-red-500 hover:bg-red-600 mb-2 backdrop-blur-sm">
                                    مصدر غير موثوق
                                  </Badge>
                                  <p className="text-sm text-red-300 font-medium">
                                    الرابط يحتوي على محتوى مضلل أو من مصدر غير معتمد. تجنب النشر.
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Technical Info Box */}
                      <div className="mt-6 p-3 bg-white/5 rounded-lg border border-white/15 backdrop-blur-sm">
                        <div className="flex items-start gap-2">
                          <Info className="h-4 w-4 text-blue-300 mt-0.5 flex-shrink-0" />
                          <div className="text-xs text-white/70">
                            <span className="font-semibold text-white">التقنية المستخدمة:</span> يتم تحليل الروابط
                            باستخدام نماذج BERT وخوارزميات كشف الأخبار المضللة مع التحقق من البيانات الوصفية والمصادر
                            المرجعية.
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Additional Info Card */}
                <Card className="border-white/20 bg-white/5 backdrop-blur-xl">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <div className="h-10 w-10 rounded-lg bg-yellow-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-yellow-500/30">
                        <AlertCircle className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold mb-2 text-white">ملاحظة مهمة للصحفيين</h4>
                        <p className="text-sm text-white/70 leading-relaxed">
                          نظام التحقق من الأخبار يعتمد على تقنيات الذكاء الاصطناعي المتقدمة بما في ذلك نماذج BERT
                          وخوارزميات كشف الأخبار الزائفة. يُنصح دائماً بالمراجعة اليدوية والتحقق من مصادر متعددة قبل نشر
                          أي محتوى. هذه الأداة مساعدة وليست بديلاً عن التدقيق الصحفي المهني.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === "content-gen" && (
              <div className="space-y-6">
                {!isLoggedIn ? (
                  <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl">
                    <CardContent className="py-12 text-center">
                      <Lock className="h-12 w-12 mx-auto mb-4 text-white/50" />
                      <h3 className="text-lg font-semibold mb-2 text-white">الوصول محمي</h3>
                      <p className="text-white/70 mb-4">
                        يجب تسجيل الدخول للوصول إلى استوديو الإبداع بالذكاء الاصطناعي
                      </p>
                      <Button
                        onClick={() => setShowAuthDialog(true)}
                        className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold gap-2 shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                      >
                        تسجيل الدخول / إنشاء حساب
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    {/* Hero Section with glassmorphism */}
                    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#0000FF] via-[#4169E1] to-[#6366f1] p-8 text-white shadow-2xl">
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-3 bg-white/20 backdrop-blur-sm rounded-lg shadow-lg">
                            <Sparkles className="h-8 w-8 text-yellow-400" />
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold drop-shadow-lg">استوديو الإبداع بالذكاء الاصطناعي</h2>
                            <p className="text-white/80">غرفة أخبار المستقبل - مدعومة بأحدث نماذج اللغة الكبيرة</p>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm border-white/30">
                          <Brain className="h-3 w-3 mr-1" />
                          مدعوم بـ GPT-4 + Transformer Models
                        </Badge>
                      </div>
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
                    </div>

                    {/* 7 Module Categories with colorful icons */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Module 1: Fast News Writing */}
                      <Card className="border-white/20 hover:border-yellow-400 transition-all hover:shadow-lg hover:shadow-yellow-400/30 bg-white/10 backdrop-blur-xl group hover:scale-105 duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-yellow-400/20 rounded-lg group-hover:bg-yellow-400/30 transition-colors backdrop-blur-sm">
                                <Zap className="h-6 w-6 text-yellow-400" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-white">كتابة الأخبار السريعة</CardTitle>
                                <CardDescription className="text-white/70">
                                  تحويل البيانات إلى قصص صحفية احترافية
                                </CardDescription>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <FileText className="h-4 w-4 mr-2 text-yellow-400" />
                            تلخيص التقارير الطويلة
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <BarChart3 className="h-4 w-4 mr-2 text-yellow-400" />
                            تحويل البيانات إلى صحافة البيانات
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <RefreshCw className="h-4 w-4 mr-2 text-yellow-400" />
                            إعادة صياغة الأخبار
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Module 2: Diverse Content Creation */}
                      <Card className="border-white/20 hover:border-purple-400 transition-all hover:shadow-lg hover:shadow-purple-400/30 bg-white/10 backdrop-blur-xl group hover:scale-105 duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-purple-400/20 rounded-lg group-hover:bg-purple-400/30 transition-colors backdrop-blur-sm">
                                <Layers className="h-6 w-6 text-purple-400" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-white">إنشاء محتوى متنوع</CardTitle>
                                <CardDescription className="text-white/70">
                                  مقالات رأي، تغريدات، وملخصات
                                </CardDescription>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <MessageSquare className="h-4 w-4 mr-2 text-purple-400" />
                            مقالات الرأي والتحليل
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Hash className="h-4 w-4 mr-2 text-purple-400" />
                            منشورات وسائل التواصل
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Users className="h-4 w-4 mr-2 text-purple-400" />
                            ملخصات المؤتمرات والبيانات
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Module 3: Catchy Headlines */}
                      <Card className="border-white/20 hover:border-orange-400 transition-all hover:shadow-lg hover:shadow-orange-400/30 bg-white/10 backdrop-blur-xl group hover:scale-105 duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-orange-400/20 rounded-lg group-hover:bg-orange-400/30 transition-colors backdrop-blur-sm">
                                <Type className="h-6 w-6 text-orange-400" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-white">عناوين جذابة</CardTitle>
                                <CardDescription className="text-white/70">
                                  توليد عناوين احترافية وملفتة
                                </CardDescription>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Search className="h-4 w-4 mr-2 text-orange-400" />
                            عناوين محسّنة لـ SEO
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Lightbulb className="h-4 w-4 mr-2 text-orange-400" />
                            اقتراحات عناوين بديلة
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <TrendingUp className="h-4 w-4 mr-2 text-orange-400" />
                            عناوين فيروسية
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Module 4: Research & Context */}
                      <Card className="border-white/20 hover:border-emerald-400 transition-all hover:shadow-lg hover:shadow-emerald-400/30 bg-white/10 backdrop-blur-xl group hover:scale-105 duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-emerald-400/20 rounded-lg group-hover:bg-emerald-400/30 transition-colors backdrop-blur-sm">
                                <BookOpen className="h-6 w-6 text-emerald-400" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-white">البحث والتحقق الذكي</CardTitle>
                                <CardDescription className="text-white/70">مصادر موثوقة وسياق شامل</CardDescription>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Link2 className="h-4 w-4 mr-2 text-emerald-400" />
                            اقتراح مصادر موثوقة
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <GitCompare className="h-4 w-4 mr-2 text-emerald-400" />
                            مقارنة المصادر المتعددة
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <FileSearch className="h-4 w-4 mr-2 text-emerald-400" />
                            توليد السياق التاريخي
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Module 5: Media Assistance */}
                      <Card className="border-white/20 hover:border-cyan-400 transition-all hover:shadow-lg hover:shadow-cyan-400/30 bg-white/10 backdrop-blur-xl group hover:scale-105 duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-cyan-400/20 rounded-lg group-hover:bg-cyan-400/30 transition-colors backdrop-blur-sm">
                                <ImageIcon className="h-6 w-6 text-cyan-400" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-white">المساعدة في الوسائط</CardTitle>
                                <CardDescription className="text-white/70">صور، رسوم بيانية، وفيديو</CardDescription>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <ImageIcon className="h-4 w-4 mr-2 text-cyan-400" />
                            اقتراحات الصور والإنفوجرافيك
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <PieChart className="h-4 w-4 mr-2 text-cyan-400" />
                            توليد رسوم بيانية مبسطة
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Video className="h-4 w-4 mr-2 text-cyan-400" />
                            اقتراحات مقاطع الفيديو
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Module 6: Style Enhancement */}
                      <Card className="border-white/20 hover:border-pink-400 transition-all hover:shadow-lg hover:shadow-pink-400/30 bg-white/10 backdrop-blur-xl group hover:scale-105 duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-pink-400/20 rounded-lg group-hover:bg-pink-400/30 transition-colors backdrop-blur-sm">
                                <Wand2 className="h-6 w-6 text-pink-400" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-white">تحسين الأسلوب</CardTitle>
                                <CardDescription className="text-white/70">تدقيق لغوي وتحسين النبرة</CardDescription>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <CheckCircle2 className="h-4 w-4 mr-2 text-pink-400" />
                            تدقيق إملائي ونحوي
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Settings className="h-4 w-4 mr-2 text-pink-400" />
                            ضبط نبرة الأسلوب
                          </Button>
                          <Button
                            variant="outline"
                            className="w-full justify-start border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <AlignLeft className="h-4 w-4 mr-2 text-pink-400" />
                            تبسيط اللغة
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Module 7: Automated Workflows */}
                      <Card className="border-white/20 hover:border-orange-400 transition-all hover:shadow-lg hover:shadow-orange-400/30 bg-white/10 backdrop-blur-xl group md:col-span-2 hover:scale-105 duration-300">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-orange-400/20 rounded-lg group-hover:bg-orange-400/30 transition-colors backdrop-blur-sm">
                                <Workflow className="h-6 w-6 text-orange-400" />
                              </div>
                              <div>
                                <CardTitle className="text-lg text-white">سير العمل الآلي</CardTitle>
                                <CardDescription className="text-white/70">أتمتة العمليات المتكررة</CardDescription>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <Button
                              variant="outline"
                              className="border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                            >
                              <Cloud className="h-4 w-4 mr-2 text-orange-400" />
                              نشرة الطقس
                            </Button>
                            <Button
                              variant="outline"
                              className="border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                            >
                              <Trophy className="h-4 w-4 mr-2 text-orange-400" />
                              أخبار الرياضة
                            </Button>
                            <Button
                              variant="outline"
                              className="border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                            >
                              <TrendingUp className="h-4 w-4 mr-2 text-orange-400" />
                              تحديثات الأسهم
                            </Button>
                            <Button
                              variant="outline"
                              className="border-white/30 text-white/80 hover:bg-white/10 backdrop-blur-sm bg-transparent"
                            >
                              <Calendar className="h-4 w-4 mr-2 text-orange-400" />
                              تقارير شهرية
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Smart Editor with glassmorphism */}
                    <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-white">
                          <Edit3 className="h-5 w-5 text-yellow-400" />
                          المحرر الذكي
                        </CardTitle>
                        <CardDescription className="text-white/70">
                          اكتب وحرر محتواك مع مساعدة الذكاء الاصطناعي
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Textarea
                          placeholder="ابدأ الكتابة هنا... سيساعدك الذكاء الاصطناعي في تحسين المحتوى"
                          className="min-h-[300px] resize-none bg-white/5 border-white/20 text-white placeholder:text-white/40"
                          value={editorContent}
                          onChange={(e) => setEditorContent(e.target.value)}
                        />
                        <div className="flex gap-2">
                          <Button
                            onClick={() => setIsGenerating(!isGenerating)}
                            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                          >
                            <Sparkles className="h-4 w-4 mr-2" />
                            {isGenerating ? "جاري التوليد..." : "توليد المحتوى"}
                          </Button>
                          <Button
                            variant="outline"
                            className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm bg-transparent"
                          >
                            <Save className="h-4 w-4 mr-2" />
                            حفظ
                          </Button>
                        </div>
                        {isGenerating && (
                          <div className="relative min-h-[200px] p-6 border-2 border-dashed border-white/20 rounded-lg bg-white/5 backdrop-blur-lg">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <div className="h-16 w-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                                <p className="text-lg font-semibold text-yellow-400">جارٍ توليد المحتوى...</p>
                                <p className="text-white/70 mt-2">
                                  يرجى الانتظار بينما يقوم الذكاء الاصطناعي بصياغة النص.
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        {!isGenerating && editorContent && (
                          <div className="p-6 border-2 border-white/20 rounded-lg bg-white/5 backdrop-blur-lg">
                            <div className="space-y-4 text-sm leading-relaxed text-white/80">
                              <p>{editorContent}</p>
                            </div>
                            <div className="flex items-center justify-between text-xs text-white/60 pt-4 border-t mt-4">
                              <div className="flex items-center gap-1">
                                <Brain className="h-3 w-3" />
                                <span>تم التوليد بواسطة GPT-4 • الدقة: 98.4% • الوقت: 2.3 ثانية</span>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="link" className="text-white/60 p-0 h-auto">
                                  <Copy className="h-3 w-3" /> نسخ
                                </Button>
                                <Button variant="link" className="text-white/60 p-0 h-auto">
                                  <Download className="h-3 w-3" /> تحميل
                                </Button>
                                <Button variant="link" className="text-white/60 p-0 h-auto">
                                  <Share2 className="h-3 w-3" /> مشاركة
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>
            )}

            {activeSection === "impact-analytics" && (
              <div className="grid grid-cols-1 gap-6">
                {/* Impact Analytics */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <BarChart3 className="h-5 w-5 text-purple-400" />
                      تحليلات التفاعل
                    </CardTitle>
                    <CardDescription className="text-white/70">مقاييس الأداء عبر المنصات ورؤى الجمهور</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={engagementData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" />
                        <XAxis dataKey="platform" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip wrapperClassName="backdrop-blur-lg bg-white/10 border border-white/20 rounded-md" />
                        <Legend wrapperClassName="text-white/70" />
                        <Bar dataKey="views" fill="#8b5cf6" name="المشاهدات" />
                        <Bar dataKey="engagement" fill="#a855f7" name="التفاعل" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === "data-lab" && (
              <div className="grid grid-cols-1 gap-6">
                {/* Data Lab */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Database className="h-5 w-5 text-emerald-400" />
                      مختبر البيانات
                    </CardTitle>
                    <CardDescription className="text-white/70">
                      أدوات التحليلات المتقدمة واستكشاف البيانات
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border border-white/20 rounded-lg bg-white/5 backdrop-blur-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Globe className="h-4 w-4 text-emerald-400" />
                            <span className="text-sm font-semibold text-white">مصادر البيانات</span>
                          </div>
                          <p className="text-2xl font-bold text-emerald-400">247</p>
                          <p className="text-xs text-white/70 mt-1">واجهات برمجية متصلة</p>
                        </div>
                        <div className="p-4 border border-white/20 rounded-lg bg-white/5 backdrop-blur-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Activity className="h-4 w-4 text-emerald-400" />
                            <span className="text-sm font-semibold text-white">معدل المعالجة</span>
                          </div>
                          <p className="text-2xl font-bold text-emerald-400">1.2 م</p>
                          <p className="text-xs text-white/70 mt-1">مقال / يوم</p>
                        </div>
                      </div>
                      <div className="p-6 border-2 border-dashed border-white/20 rounded-lg text-center bg-white/5 backdrop-blur-lg">
                        <Database className="h-12 w-12 mx-auto mb-3 text-white/50" />
                        <p className="text-sm text-white/70">أدوات تحليل البيانات المتقدمة قادمة قريباً</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === "model-registry" && (
              <div className="space-y-6">
                {/* Core Models Integration */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Brain className="h-5 w-5 text-yellow-400" />
                      البنية التقنية لنماذج الذكاء الاصطناعي
                    </CardTitle>
                    <CardDescription className="text-white/70">
                      نظرة شاملة على النماذج والخوارزميات المستخدمة في منصة سند
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="nlp" className="space-y-6">
                      <TabsList className="grid w-full grid-cols-3 bg-white/5 border-white/20 backdrop-blur-lg">
                        <TabsTrigger
                          value="nlp"
                          className="text-white/70 data-[state=active]:bg-white/15 data-[state=active]:text-white"
                        >
                          معالجة اللغة الطبيعية
                        </TabsTrigger>
                        <TabsTrigger
                          value="analysis"
                          className="text-white/70 data-[state=active]:bg-white/15 data-[state=active]:text-white"
                        >
                          نماذج التحليل
                        </TabsTrigger>
                        <TabsTrigger
                          value="detection"
                          className="text-white/70 data-[state=active]:bg-white/15 data-[state=active]:text-white"
                        >
                          كشف الاتجاهات
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="nlp" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Card className="border-yellow-400/30 bg-yellow-400/5 backdrop-blur-lg shadow-md">
                            <CardHeader>
                              <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-lg bg-yellow-400 flex items-center justify-center shadow-md shadow-yellow-400/30">
                                  <Brain className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <CardTitle className="text-base text-white">نماذج اللغة الكبيرة (LLM)</CardTitle>
                                  <Badge variant="secondary" className="text-xs mt-1 bg-white/10 backdrop-blur-sm">
                                    Core Model
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">النموذج الأساسي</span>
                                  <Badge className="bg-white/10 backdrop-blur-sm">GPT-4</Badge>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">المعلمات</span>
                                  <span className="font-mono text-xs text-white/70">1.76T</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">دقة التحليل</span>
                                  <span className="text-green-400 font-semibold">98.4%</span>
                                </div>
                              </div>
                              <div className="pt-2 border-t border-white/15">
                                <p className="text-xs text-white/70">
                                  يُستخدم في توليد المحتوى، التلخيص، والتحليل اللغوي العميق
                                </p>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-blue-400/30 bg-blue-400/5 backdrop-blur-lg shadow-md">
                            <CardHeader>
                              <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-lg bg-blue-400 flex items-center justify-center shadow-md shadow-blue-400/30">
                                  <Shield className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <CardTitle className="text-base text-white">BERT للغة العربية</CardTitle>
                                  <Badge variant="secondary" className="text-xs mt-1 bg-white/10 backdrop-blur-sm">
                                    NLP Engine
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">الإصدار</span>
                                  <Badge className="bg-white/10 backdrop-blur-sm">AraBERT v2.0</Badge>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">حجم النموذج</span>
                                  <span className="font-mono text-xs text-white/70">340M</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">دقة التصنيف</span>
                                  <span className="text-green-400 font-semibold">96.2%</span>
                                </div>
                              </div>
                              <div className="pt-2 border-t border-white/15">
                                <p className="text-xs text-white/70">
                                  محرك التحقق من الحقائق وتحليل المشاعر في النصوص العربية
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="analysis" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Card className="border-purple-400/30 bg-purple-400/5 backdrop-blur-lg shadow-md">
                            <CardHeader>
                              <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-lg bg-purple-400 flex items-center justify-center shadow-md shadow-purple-400/30">
                                  <Search className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <CardTitle className="text-base text-white">نماذج التشابه والتصنيف</CardTitle>
                                  <Badge variant="secondary" className="text-xs mt-1 bg-white/10 backdrop-blur-sm">
                                    Classification
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">الخوارزمية</span>
                                  <Badge className="bg-white/10 backdrop-blur-sm">Sentence-BERT</Badge>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">نوع التحليل</span>
                                  <span className="text-xs text-white/70">Semantic Similarity</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">معدل الأداء</span>
                                  <span className="text-green-400 font-semibold">2.4ms</span>
                                </div>
                              </div>
                              <div className="pt-2 border-t border-white/15">
                                <p className="text-xs text-white/70">
                                  تحديد التشابه بين المقالات وتصنيف المحتوى تلقائياً
                                </p>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-red-400/30 bg-red-400/5 backdrop-blur-lg shadow-md">
                            <CardHeader>
                              <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-lg bg-red-400 flex items-center justify-center shadow-md shadow-red-400/30">
                                  <XCircle className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <CardTitle className="text-base text-white">كاشف الأخبار المضللة</CardTitle>
                                  <Badge variant="secondary" className="text-xs mt-1 bg-white/10 backdrop-blur-sm">
                                    Fake News Detection
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">التقنية</span>
                                  <Badge className="bg-white/10 backdrop-blur-sm">Multi-Head Attention</Badge>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">معدل الكشف</span>
                                  <span className="font-mono text-xs text-white/70">94.7%</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">False Positives</span>
                                  <span className="text-orange-400 font-semibold">2.1%</span>
                                </div>
                              </div>
                              <div className="pt-2 border-t border-white/15">
                                <p className="text-xs text-white/70">
                                  نظام متقدم لكشف الأخبار الزائفة والمعلومات المضللة
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>

                      <TabsContent value="detection" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Card className="border-yellow-400/30 bg-yellow-400/5 backdrop-blur-lg shadow-md">
                            <CardHeader>
                              <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-lg bg-yellow-400 flex items-center justify-center shadow-md shadow-yellow-400/30">
                                  <TrendingUp className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <CardTitle className="text-base text-white">نماذج كشف الاتجاهات</CardTitle>
                                  <Badge variant="secondary" className="text-xs mt-1 bg-white/10 backdrop-blur-sm">
                                    Trend Detection
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">الخوارزمية</span>
                                  <Badge className="bg-white/10 backdrop-blur-sm">LDA + LSTM</Badge>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">النطاق الزمني</span>
                                  <span className="text-xs text-white/70">Real-time Streaming</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">معدل المعالجة</span>
                                  <span className="text-green-400 font-semibold">15K/min</span>
                                </div>
                              </div>
                              <div className="pt-2 border-t border-white/15">
                                <p className="text-xs text-white/70">رصد وتحليل الاتجاهات الناشئة في الوقت الفعلي</p>
                              </div>
                            </CardContent>
                          </Card>

                          <Card className="border-cyan-400/30 bg-cyan-400/5 backdrop-blur-lg shadow-md">
                            <CardHeader>
                              <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-lg bg-cyan-400 flex items-center justify-center shadow-md shadow-cyan-400/30">
                                  <Target className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                  <CardTitle className="text-base text-white">Topic Modeling</CardTitle>
                                  <Badge variant="secondary" className="text-xs mt-1 bg-white/10 backdrop-blur-sm">
                                    Clustering
                                  </Badge>
                                </div>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3">
                              <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">التقنية</span>
                                  <Badge className="bg-white/10 backdrop-blur-sm">BERTopic</Badge>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">عدد المواضيع</span>
                                  <span className="font-mono text-xs text-white/70">150+</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-white/70">دقة التجميع</span>
                                  <span className="text-green-400 font-semibold">91.8%</span>
                                </div>
                              </div>
                              <div className="pt-2 border-t border-white/15">
                                <p className="text-xs text-white/70">
                                  تجميع وتصنيف المحتوى الإخباري إلى مواضيع ذات صلة
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>

                {/* Algorithms & Frameworks Overview */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Database className="h-5 w-5 text-emerald-400" />
                      الخوارزميات والأطر التقنية
                    </CardTitle>
                    <CardDescription className="text-white/70">
                      نظرة عامة على المكونات التقنية الأساسية للمنصة
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 border-2 border-yellow-400/20 rounded-lg hover:border-yellow-400/50 transition-colors backdrop-blur-lg bg-white/5">
                        <div className="flex items-center justify-between mb-3">
                          <Brain className="h-8 w-8 text-yellow-400" />
                          <Badge className="bg-green-400">Active</Badge>
                        </div>
                        <h4 className="font-semibold text-sm text-white mb-1">Transformer Models</h4>
                        <p className="text-xs text-white/70 mb-2">البنية الأساسية لمعالجة اللغة الطبيعية</p>
                        <div className="flex gap-1">
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            Attention
                          </Badge>
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            Encoder
                          </Badge>
                        </div>
                      </div>

                      <div className="p-4 border-2 border-blue-400/20 rounded-lg hover:border-blue-400/50 transition-colors backdrop-blur-lg bg-white/5">
                        <div className="flex items-center justify-between mb-3">
                          <Shield className="h-8 w-8 text-blue-400" />
                          <Badge className="bg-green-400">Active</Badge>
                        </div>
                        <h4 className="font-semibold text-sm text-white mb-1">BERT/GPT Models</h4>
                        <p className="text-xs text-white/70 mb-2">نماذج اللغة للفهم والتوليد</p>
                        <div className="flex gap-1">
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            Bi-directional
                          </Badge>
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            Pre-trained
                          </Badge>
                        </div>
                      </div>

                      <div className="p-4 border-2 border-purple-400/20 rounded-lg hover:border-purple-400/50 transition-colors backdrop-blur-lg bg-white/5">
                        <div className="flex items-center justify-between mb-3">
                          <Target className="h-8 w-8 text-purple-400" />
                          <Badge className="bg-green-400">Active</Badge>
                        </div>
                        <h4 className="font-semibold text-sm text-white mb-1">Topic Modeling</h4>
                        <p className="text-xs text-white/70 mb-2">اكتشاف المواضيع والتجميع</p>
                        <div className="flex gap-1">
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            LDA
                          </Badge>
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            BERTopic
                          </Badge>
                        </div>
                      </div>

                      <div className="p-4 border-2 border-cyan-400/20 rounded-lg hover:border-cyan-400/50 transition-colors backdrop-blur-lg bg-white/5">
                        <div className="flex items-center justify-between mb-3">
                          <AlertCircle className="h-8 w-8 text-cyan-400" />
                          <Badge className="bg-green-400">Active</Badge>
                        </div>
                        <h4 className="font-semibold text-sm text-white mb-1">Fake News Detection</h4>
                        <p className="text-xs text-white/70 mb-2">كشف المعلومات المضللة</p>
                        <div className="flex gap-1">
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            Multi-Modal
                          </Badge>
                          <Badge variant="outline" className="text-xs border-white/30 text-white/70">
                            Deep Learning
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Model Performance Metrics */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <BarChart3 className="h-5 w-5 text-purple-400" />
                      مقاييس أداء النماذج
                    </CardTitle>
                    <CardDescription className="text-white/70">
                      مؤشرات الأداء الرئيسية للنماذج التشغيلية
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "GPT-4 (توليد المحتوى)", accuracy: 98.4, latency: "1.2s", throughput: "850/min" },
                        { name: "BERT (التحقق من الحقائق)", accuracy: 96.2, latency: "0.3s", throughput: "3200/min" },
                        { name: "FakeNews Detector", accuracy: 94.7, latency: "0.5s", throughput: "2100/min" },
                        { name: "Topic Modeling (BERTopic)", accuracy: 91.8, latency: "0.8s", throughput: "1500/min" },
                      ].map((model, idx) => (
                        <div key={idx} className="p-3 border border-white/20 rounded-lg backdrop-blur-lg bg-white/5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-semibold text-white">{model.name}</span>
                            <Badge variant="secondary" className="bg-white/10 backdrop-blur-sm">
                              {model.accuracy}% دقة
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-xs">
                            <div>
                              <span className="text-white/70">زمن الاستجابة</span>
                              <p className="font-mono text-purple-400 font-semibold">{model.latency}</p>
                            </div>
                            <div>
                              <span className="text-white/70">معدل المعالجة</span>
                              <p className="font-mono text-purple-400 font-semibold">{model.throughput}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeSection === "settings" && (
              <div className="space-y-6">
                {/* Password & Security */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Shield className="h-5 w-5 text-yellow-400" />
                      كلمة السر والأمان
                    </CardTitle>
                    <CardDescription className="text-white/70">
                      إدارة كلمة المرور وإعدادات الأمان الخاصة بك
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {!isCodeVerified ? (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="verification-email" className="text-white/80">
                            البريد الإلكتروني
                          </Label>
                          <Input
                            id="verification-email"
                            type="email"
                            value={verificationEmail}
                            onChange={(e) => setVerificationEmail(e.target.value)}
                            placeholder="أدخل بريدك الإلكتروني"
                            className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                            dir="rtl"
                          />
                        </div>
                        <Button
                          onClick={handleSendVerificationCode}
                          className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                          disabled={!verificationEmail}
                        >
                          إرسال رمز التحقق
                        </Button>

                        <Dialog open={showVerificationCodeDialog} onOpenChange={setShowVerificationCodeDialog}>
                          <DialogContent className="sm:max-w-md bg-white/5 border-white/20 backdrop-blur-lg" dir="rtl">
                            <DialogHeader>
                              <DialogTitle className="text-right text-white">إدخال رمز التحقق</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="space-y-2">
                                <Label htmlFor="verification-code" className="text-white/80">
                                  رمز التحقق
                                </Label>
                                <Input
                                  id="verification-code"
                                  type="text"
                                  value={verificationCode}
                                  onChange={(e) => setVerificationCode(e.target.value)}
                                  placeholder="أدخل الرمز المكون من 6 أرقام"
                                  className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                                  dir="rtl"
                                  maxLength={6}
                                />
                                <p className="text-xs text-white/60 text-right">
                                  تم إرسال رمز التحقق إلى {verificationEmail}
                                </p>
                              </div>
                              <Button
                                onClick={handleVerifyCode}
                                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                              >
                                تحقق من الرمز
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </>
                    ) : (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="new-password" className="text-white/80">
                            كلمة المرور الجديدة
                          </Label>
                          <Input
                            id="new-password"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="أدخل كلمة المرور الجديدة"
                            className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                            dir="rtl"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirm-password" className="text-white/80">
                            تأكيد كلمة المرور
                          </Label>
                          <Input
                            id="confirm-password"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="أعد إدخال كلمة المرور"
                            className="text-right bg-white/5 border-white/20 text-white placeholder:text-white/40"
                            dir="rtl"
                          />
                        </div>
                        <Button
                          onClick={handleChangePassword}
                          className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg hover:shadow-yellow-500/50 transition-all hover:scale-105"
                          disabled={!newPassword || !confirmPassword}
                        >
                          تغيير كلمة المرور
                        </Button>
                      </>
                    )}
                  </CardContent>
                </Card>

                {/* Privacy Verification */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Globe className="h-5 w-5 text-cyan-400" />
                      التحقق من الخصوصية
                    </CardTitle>
                    <CardDescription className="text-white/70">إدارة الأجهزة المتصلة والجلسات النشطة</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-right text-white">الأجهزة المتصلة</h4>
                      {activeSessions.map((session) => (
                        <div
                          key={session.id}
                          className="flex items-center justify-between p-3 border border-white/15 rounded-lg bg-white/5 backdrop-blur-lg"
                        >
                          <div className="flex items-center gap-2">
                            {session.current && (
                              <Badge
                                variant="outline"
                                className="text-xs border-green-400 text-green-400 bg-green-400/10 backdrop-blur-sm"
                              >
                                نشط الآن
                              </Badge>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-white">{session.device}</p>
                            <p className="text-xs text-white/70">
                              {session.location} • {session.lastActive}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="destructive" onClick={handleLogoutAllDevices} className="w-full">
                      تسجيل الخروج من جميع الأجهزة
                    </Button>
                  </CardContent>
                </Card>

                {/* Language Settings */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Globe className="h-5 w-5 text-blue-400" />
                      إعدادات اللغة
                    </CardTitle>
                    <CardDescription className="text-white/70">اختر لغة الواجهة</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-3">
                      <Button
                        variant={selectedLanguage === "ar" ? "default" : "outline"}
                        onClick={() => handleLanguageChange("ar")}
                        className={`${selectedLanguage === "ar" ? "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg" : "border-white/30 text-white/70 hover:bg-white/10 backdrop-blur-sm"}`}
                      >
                        العربية
                      </Button>
                      <Button
                        variant={selectedLanguage === "fr" ? "default" : "outline"}
                        onClick={() => handleLanguageChange("fr")}
                        className={`${selectedLanguage === "fr" ? "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg" : "border-white/30 text-white/70 hover:bg-white/10 backdrop-blur-sm"}`}
                      >
                        Français
                      </Button>
                      <Button
                        variant={selectedLanguage === "en" ? "default" : "outline"}
                        onClick={() => handleLanguageChange("en")}
                        className={`${selectedLanguage === "en" ? "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold shadow-lg" : "border-white/30 text-white/70 hover:bg-white/10 backdrop-blur-sm"}`}
                      >
                        English
                      </Button>
                    </div>
                    <p className="text-xs text-white/70 text-right mt-3">
                      سيتم تطبيق التغييرات فوراً على جميع أجزاء المنصة
                    </p>
                  </CardContent>
                </Card>

                {/* Activity Log */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Activity className="h-5 w-5 text-yellow-400" />
                      سجل النشاطات
                    </CardTitle>
                    <CardDescription className="text-white/70">تتبع استخدامك للمنصة ونشاطاتك الصحفية</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/15 backdrop-blur-lg">
                          <p className="text-2xl font-bold text-yellow-400" dir="ltr">
                            127
                          </p>
                          <p className="text-sm text-white/70">أخبار تم التحقق منها</p>
                        </div>
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/15 backdrop-blur-lg">
                          <p className="text-2xl font-bold text-yellow-400" dir="ltr">
                            43
                          </p>
                          <p className="text-sm text-white/70">مقالات تم إنشاؤها</p>
                        </div>
                        <div className="text-center p-4 bg-white/5 rounded-lg border border-white/15 backdrop-blur-lg">
                          <p className="text-2xl font-bold text-yellow-400" dir="ltr">
                            8
                          </p>
                          <p className="text-sm text-white/70">مشاريع مكتملة</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-right text-white">النشاطات الأخيرة</h4>
                        <div className="space-y-2">
                          {[
                            { action: "تحقق من خبر", details: "تحليل خبر حول الانتخابات المحلية", time: "منذ 1 ساعة" },
                            {
                              action: "إنشاء مقال",
                              details: "مقال تحليلي حول التطورات الاقتصادية",
                              time: "منذ 3 ساعات",
                            },
                            { action: "مراجعة بيانات", details: "تحليل اتجاهات الأخبار الرياضية", time: "أمس" },
                          ].map((activity, i) => (
                            <div
                              key={i}
                              className="flex items-center justify-between p-3 border border-white/15 rounded-lg bg-white/5 backdrop-blur-lg"
                            >
                              <p className="text-xs text-white/70" dir="ltr">
                                {activity.time}
                              </p>
                              <div className="text-right flex-1 mx-3">
                                <p className="text-sm font-medium text-white">{activity.action}</p>
                                <p className="text-xs text-white/70">{activity.details}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Community Standards */}
                <Card className="border-white/20 bg-white/10 backdrop-blur-xl shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Shield className="h-5 w-5 text-yellow-400" />
                      معايير المجتمع
                    </CardTitle>
                    <CardDescription className="text-white/70">
                      أخلاقيات المهنة والقوانين التي يجب الالتزام بها
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-white/5 rounded-lg border border-white/15 backdrop-blur-lg">
                        <h4 className="font-semibold mb-2 text-right text-white">المبادئ الأساسية للصحافة</h4>
                        <ul className="space-y-2 text-sm text-right">
                          <li className="flex items-start gap-2">
                            <span className="text-yellow-400 mt-1">•</span>
                            <span className="text-white/80">الالتزام بالحقيقة والدقة في نقل الأخبار والمعلومات</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-yellow-400 mt-1">•</span>
                            <span className="text-white/80">الموضوعية والحياد في التغطية الإخبارية</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-yellow-400 mt-1">•</span>
                            <span className="text-white/80">احترام الخصوصية وحماية مصادر المعلومات</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-yellow-400 mt-1">•</span>
                            <span className="text-white/80">التحقق من المعلومات قبل نشرها</span>
                          </li>
                        </ul>
                      </div>

                      <div className="p-4 bg-white/5 rounded-lg border border-white/15 backdrop-blur-lg">
                        <h4 className="font-semibold mb-2 text-right text-white">الإطار القانوني</h4>
                        <ul className="space-y-2 text-sm text-right">
                          <li className="flex items-start gap-2">
                            <span className="text-blue-400 mt-1">•</span>
                            <span className="text-white/80">الامتثال لقوانين الصحافة والإعلام الجزائرية</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-400 mt-1">•</span>
                            <span className="text-white/80">احترام قوانين حقوق النشر والملكية الفكرية</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-400 mt-1">•</span>
                            <span className="text-white/80">الالتزام بلوائح سلطات ضبط الإعلام</span>
                          </li>
                        </ul>
                      </div>

                      <div className="p-4 bg-white/5 rounded-lg border border-white/15 backdrop-blur-lg">
                        <h4 className="font-semibold mb-2 text-right text-white">استخدام الذكاء الاصطناعي بمسؤولية</h4>
                        <ul className="space-y-2 text-sm text-right">
                          <li className="flex items-start gap-2">
                            <span className="text-purple-400 mt-1">•</span>
                            <span className="text-white/80">الذكاء الاصطناعي أداة مساعدة وليس بديلاً عن الصحفي</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-purple-400 mt-1">•</span>
                            <span className="text-white/80">
                              المراجعة البشرية إلزامية لجميع المحتويات الناتجة عن الذكاء الاصطناعي
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-purple-400 mt-1">•</span>
                            <span className="text-white/80">الشفافية في الإعلان عن استخدام أدوات الذكاء الاصطناعي</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-purple-400 mt-1">•</span>
                            <span className="text-white/80">
                              عدم استخدام الذكاء الاصطناعي لنشر معلومات مضللة أو زائفة
                            </span>
                          </li>
                        </ul>
                      </div>

                      <div className="p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/30 backdrop-blur-lg">
                        <p className="text-sm text-right text-yellow-300">
                          <strong>تنبيه:</strong> أي انتهاك لهذه المعايير قد يؤدي إلى تعليق أو إلغاء حسابك على منصة سند
                          AI. للمزيد من المعلومات، يرجى الاتصال بوزارة الاتصال أو السلطات المعنية.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export { AiJournalismDashboard }
