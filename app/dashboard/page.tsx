"use client"

import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  DollarSign,
  ShoppingCart,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Bar,
  BarChart,
  ResponsiveContainer,
} from "recharts"

// 라인 차트 데이터
const lineChartData = [
  { month: "1월", 매출: 4000, 주문: 2400 },
  { month: "2월", 매출: 3000, 주문: 1398 },
  { month: "3월", 매출: 2000, 주문: 9800 },
  { month: "4월", 매출: 2780, 주문: 3908 },
  { month: "5월", 매출: 1890, 주문: 4800 },
  { month: "6월", 매출: 2390, 주문: 3800 },
  { month: "7월", 매출: 3490, 주문: 4300 },
]

// 바 차트 데이터
const barChartData = [
  { name: "월", value: 400 },
  { name: "화", value: 300 },
  { name: "수", value: 500 },
  { name: "목", value: 280 },
  { name: "금", value: 590 },
  { name: "토", value: 320 },
  { name: "일", value: 200 },
]

// 최근 활동 데이터
const recentActivities = [
  {
    id: 1,
    user: "김철수",
    action: "새 주문을 생성했습니다",
    time: "2분 전",
    avatar: "/avatars/01.png",
  },
  {
    id: 2,
    user: "이영희",
    action: "결제를 완료했습니다",
    time: "5분 전",
    avatar: "/avatars/02.png",
  },
  {
    id: 3,
    user: "박민수",
    action: "상품 리뷰를 작성했습니다",
    time: "12분 전",
    avatar: "/avatars/03.png",
  },
  {
    id: 4,
    user: "정지은",
    action: "회원가입을 완료했습니다",
    time: "25분 전",
    avatar: "/avatars/04.png",
  },
  {
    id: 5,
    user: "최현우",
    action: "장바구니에 상품을 추가했습니다",
    time: "1시간 전",
    avatar: "/avatars/05.png",
  },
]

// 인기 상품 데이터
const popularProducts = [
  { name: "무선 이어폰", sales: 1234, trend: 12.5, isUp: true },
  { name: "스마트 워치", sales: 987, trend: 8.2, isUp: true },
  { name: "노트북 스탠드", sales: 756, trend: 3.1, isUp: false },
  { name: "기계식 키보드", sales: 654, trend: 15.3, isUp: true },
  { name: "USB-C 허브", sales: 432, trend: 5.7, isUp: false },
]

const lineChartConfig = {
  매출: {
    label: "매출",
    color: "var(--chart-1)",
  },
  주문: {
    label: "주문",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

const barChartConfig = {
  value: {
    label: "방문자",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="대시보드"
        description="주요 지표와 통계를 한눈에 확인하세요."
      />

      {/* 통계 카드 */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="총 사용자"
          value="12,345"
          icon={Users}
          trend={{ value: 12.5, isPositive: true }}
          description="지난 달 대비"
        />
        <StatCard
          title="총 매출"
          value="₩45,231,000"
          icon={DollarSign}
          trend={{ value: 8.2, isPositive: true }}
          description="지난 달 대비"
        />
        <StatCard
          title="주문 수"
          value="1,234"
          icon={ShoppingCart}
          trend={{ value: 3.1, isPositive: false }}
          description="지난 달 대비"
        />
        <StatCard
          title="방문자"
          value="56,789"
          icon={Eye}
          trend={{ value: 15.3, isPositive: true }}
          description="지난 달 대비"
        />
      </div>

      {/* 차트 영역 */}
      <div className="mb-8 grid gap-4 lg:grid-cols-2">
        {/* 라인 차트 */}
        <Card>
          <CardHeader>
            <CardTitle>월별 매출 추이</CardTitle>
            <CardDescription>올해 월별 매출과 주문 현황입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={lineChartConfig} className="h-[300px] w-full">
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="monotone"
                  dataKey="매출"
                  stroke="var(--color-매출)"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="주문"
                  stroke="var(--color-주문)"
                  strokeWidth={2}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* 바 차트 */}
        <Card>
          <CardHeader>
            <CardTitle>일별 방문자</CardTitle>
            <CardDescription>이번 주 일별 방문자 현황입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={barChartConfig} className="h-[300px] w-full">
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="var(--color-value)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* 하단 섹션 */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* 최근 활동 */}
        <Card>
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
            <CardDescription>최근 사용자 활동 내역입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center gap-4">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={activity.avatar} alt={activity.user} />
                    <AvatarFallback>
                      {activity.user.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {activity.user}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.action}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 인기 상품 */}
        <Card>
          <CardHeader>
            <CardTitle>인기 상품</CardTitle>
            <CardDescription>가장 많이 판매된 상품입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {popularProducts.map((product, index) => (
                <div key={product.name} className="flex items-center gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted font-medium">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.sales.toLocaleString()}개 판매
                    </p>
                  </div>
                  <Badge
                    variant={product.isUp ? "default" : "secondary"}
                    className="flex items-center gap-1"
                  >
                    {product.isUp ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {product.trend}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
