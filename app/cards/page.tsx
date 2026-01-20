"use client"

import { toast } from "sonner"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  MapPin,
  Calendar,
  Clock,
  Star,
  Check,
  Zap,
  Crown,
} from "lucide-react"

// 팀 멤버 데이터
const teamMembers = [
  {
    name: "김철수",
    role: "프론트엔드 개발자",
    avatar: "/avatars/01.png",
    status: "online",
  },
  {
    name: "이영희",
    role: "백엔드 개발자",
    avatar: "/avatars/02.png",
    status: "offline",
  },
  {
    name: "박민수",
    role: "UI/UX 디자이너",
    avatar: "/avatars/03.png",
    status: "online",
  },
  {
    name: "정지은",
    role: "프로젝트 매니저",
    avatar: "/avatars/04.png",
    status: "away",
  },
]

// 프로젝트 데이터
const projects = [
  {
    name: "웹사이트 리뉴얼",
    description: "회사 메인 웹사이트 전면 개편",
    progress: 75,
    status: "진행중",
    dueDate: "2024-02-15",
  },
  {
    name: "모바일 앱 개발",
    description: "iOS/Android 크로스 플랫폼 앱",
    progress: 45,
    status: "진행중",
    dueDate: "2024-03-30",
  },
  {
    name: "API 마이그레이션",
    description: "레거시 API를 REST로 마이그레이션",
    progress: 100,
    status: "완료",
    dueDate: "2024-01-20",
  },
]

// 가격 플랜 데이터
const pricingPlans = [
  {
    name: "Basic",
    price: "무료",
    description: "개인 사용자를 위한 기본 플랜",
    features: ["5GB 저장공간", "기본 지원", "1개 프로젝트", "커뮤니티 액세스"],
    popular: false,
    icon: Zap,
  },
  {
    name: "Pro",
    price: "₩29,000/월",
    description: "전문가와 팀을 위한 플랜",
    features: [
      "100GB 저장공간",
      "우선 지원",
      "무제한 프로젝트",
      "고급 분석",
      "API 액세스",
    ],
    popular: true,
    icon: Star,
  },
  {
    name: "Enterprise",
    price: "문의",
    description: "대규모 조직을 위한 맞춤 플랜",
    features: [
      "무제한 저장공간",
      "24/7 전담 지원",
      "맞춤 개발",
      "SLA 보장",
      "온프레미스 옵션",
    ],
    popular: false,
    icon: Crown,
  },
]

// 이벤트 데이터
const events = [
  {
    title: "팀 미팅",
    date: "오늘",
    time: "14:00 - 15:00",
    location: "회의실 A",
    type: "meeting",
  },
  {
    title: "프로젝트 리뷰",
    date: "내일",
    time: "10:00 - 11:30",
    location: "온라인",
    type: "review",
  },
  {
    title: "워크샵",
    date: "금요일",
    time: "09:00 - 17:00",
    location: "세미나실",
    type: "workshop",
  },
]

export default function CardsPage() {
  return (
    <div>
      <PageHeader
        title="카드 레이아웃"
        description="다양한 카드 UI 패턴을 확인해보세요."
      />

      <div className="space-y-8">
        {/* 소셜 미디어 스타일 카드 */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">소셜 미디어 카드</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/avatars/01.png" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-sm">John Doe</CardTitle>
                      <CardDescription className="text-xs">
                        @johndoe · 2시간 전
                      </CardDescription>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toast("더보기 메뉴")}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  오늘 새로운 프로젝트를 시작했습니다! Next.js와 Tailwind CSS를
                  사용하여 멋진 웹 애플리케이션을 만들 예정입니다. 🚀
                </p>
              </CardContent>
              <CardFooter className="border-t pt-4">
                <div className="flex w-full justify-between">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast.success("좋아요!")}
                  >
                    <Heart className="mr-1 h-4 w-4" />
                    24
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast("댓글 작성")}
                  >
                    <MessageCircle className="mr-1 h-4 w-4" />
                    12
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast.info("공유 링크가 복사되었습니다")}
                  >
                    <Share2 className="mr-1 h-4 w-4" />
                    공유
                  </Button>
                </div>
              </CardFooter>
            </Card>

            {/* 이미지 카드 */}
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-purple-500 to-pink-500" />
              <CardHeader>
                <CardTitle>멋진 풍경 사진</CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    제주도, 대한민국
                  </div>
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toast.success("좋아요!")}
                >
                  <Heart className="mr-1 h-4 w-4" />
                  156
                </Button>
                <Button
                  size="sm"
                  onClick={() => toast("자세히 보기")}
                >
                  자세히 보기
                </Button>
              </CardFooter>
            </Card>

            {/* 알림 카드 */}
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Badge>새 기능</Badge>
                  <CardTitle className="text-sm">다크 모드 지원</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  이제 다크 모드를 사용할 수 있습니다. 오른쪽 상단의 테마 토글을
                  클릭하여 변경하세요.
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => toast("확인했습니다")}
                >
                  확인
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* 팀 멤버 카드 */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">팀 멤버</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center">
                <CardHeader>
                  <div className="relative mx-auto">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback>{member.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <span
                      className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-background ${
                        member.status === "online"
                          ? "bg-green-500"
                          : member.status === "away"
                          ? "bg-yellow-500"
                          : "bg-gray-500"
                      }`}
                    />
                  </div>
                  <CardTitle className="text-base">{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                </CardHeader>
                <CardFooter className="justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.info(`${member.name}님에게 메시지 전송`)}
                  >
                    메시지
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => toast(`${member.name}님의 프로필 보기`)}
                  >
                    프로필
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* 프로젝트 카드 */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">프로젝트</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.name}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{project.name}</CardTitle>
                    <Badge
                      variant={project.status === "완료" ? "default" : "secondary"}
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>진행률</span>
                      <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} />
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4" />
                    마감일: {project.dueDate}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => toast(`${project.name} 상세 보기`)}
                  >
                    상세 보기
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* 가격 플랜 카드 */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">가격 플랜</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {pricingPlans.map((plan) => {
              const Icon = plan.icon
              return (
                <Card
                  key={plan.name}
                  className={plan.popular ? "border-primary shadow-lg" : ""}
                >
                  {plan.popular && (
                    <div className="bg-primary px-4 py-1 text-center text-sm font-medium text-primary-foreground">
                      가장 인기
                    </div>
                  )}
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{plan.name}</CardTitle>
                    <div className="text-3xl font-bold">{plan.price}</div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm">
                          <Check className="mr-2 h-4 w-4 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={() => toast.success(`${plan.name} 플랜 선택`)}
                    >
                      시작하기
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        </section>

        {/* 일정 카드 */}
        <section>
          <h2 className="mb-4 text-xl font-semibold">일정</h2>
          <Card>
            <CardHeader>
              <CardTitle>다가오는 일정</CardTitle>
              <CardDescription>이번 주 예정된 일정입니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {events.map((event, index) => (
                <div key={event.title}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{event.title}</h4>
                        <Badge variant="outline">{event.date}</Badge>
                      </div>
                      <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <Clock className="mr-1 h-3 w-3" />
                          {event.time}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="mr-1 h-3 w-3" />
                          {event.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  {index < events.length - 1 && <Separator className="mt-4" />}
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => toast("전체 일정 보기")}
              >
                전체 일정 보기
              </Button>
            </CardFooter>
          </Card>
        </section>
      </div>
    </div>
  )
}
