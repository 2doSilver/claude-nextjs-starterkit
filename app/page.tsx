import Link from "next/link"
import {
  Component,
  FileText,
  LayoutDashboard,
  CreditCard,
  Table,
  Settings,
  LogIn,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PageHeader } from "@/components/shared/page-header"

const features = [
  {
    title: "컴포넌트 쇼케이스",
    description: "Button, Input, Card 등 다양한 UI 컴포넌트 데모",
    href: "/components",
    icon: Component,
  },
  {
    title: "폼 샘플",
    description: "React Hook Form + Zod 검증 예제",
    href: "/forms",
    icon: FileText,
  },
  {
    title: "대시보드",
    description: "통계 카드와 차트를 포함한 대시보드",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "카드 레이아웃",
    description: "다양한 카드 UI 패턴",
    href: "/cards",
    icon: CreditCard,
  },
  {
    title: "데이터 테이블",
    description: "정렬, 필터, 페이지네이션 기능",
    href: "/data-table",
    icon: Table,
  },
  {
    title: "설정",
    description: "프로필 및 테마 설정",
    href: "/settings",
    icon: Settings,
  },
  {
    title: "로그인",
    description: "로그인 폼 예제",
    href: "/login",
    icon: LogIn,
  },
]

export default function HomePage() {
  return (
    <div>
      <PageHeader
        title="Next.js Starter Kit"
        description="다양한 UI 샘플을 제공하는 Next.js 16 + React 19 + Tailwind CSS v4 스타터 킷입니다."
      />

      <div className="mb-8 rounded-lg border bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6">
        <h2 className="mb-2 text-xl font-semibold">시작하기</h2>
        <p className="mb-4 text-muted-foreground">
          이 스타터 킷은 shadcn/ui 컴포넌트, React Hook Form, Zustand 등 현대적인
          기술 스택을 사용하여 구축되었습니다.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/components">
              컴포넌트 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">대시보드 보기</Link>
          </Button>
        </div>
      </div>

      <h2 className="mb-4 text-xl font-semibold">샘플 페이지</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon
          return (
            <Link key={feature.href} href={feature.href}>
              <Card className="h-full transition-colors hover:bg-accent">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      <div className="mt-8 rounded-lg border bg-muted/50 p-6">
        <h2 className="mb-4 text-xl font-semibold">기술 스택</h2>
        <div className="flex flex-wrap gap-2">
          {[
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "shadcn/ui",
            "Zustand",
            "React Hook Form",
            "Zod",
            "Recharts",
            "TanStack Table",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-background px-3 py-1 text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
