import {
  LayoutDashboard,
  Component,
  FileText,
  CreditCard,
  Table,
  Settings,
  LogIn,
  Home,
} from "lucide-react"

export const navigation = [
  {
    title: "홈",
    href: "/",
    icon: Home,
  },
  {
    title: "컴포넌트",
    href: "/components",
    icon: Component,
  },
  {
    title: "폼",
    href: "/forms",
    icon: FileText,
  },
  {
    title: "대시보드",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "카드",
    href: "/cards",
    icon: CreditCard,
  },
  {
    title: "데이터 테이블",
    href: "/data-table",
    icon: Table,
  },
  {
    title: "설정",
    href: "/settings",
    icon: Settings,
  },
  {
    title: "로그인",
    href: "/login",
    icon: LogIn,
  },
]
