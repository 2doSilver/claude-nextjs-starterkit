"use client"

import { useState } from "react"
import { toast } from "sonner"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertCircle,
  Check,
  Loader2,
  Mail,
  Plus,
  Search,
  Trash2,
} from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ComponentsPage() {
  const [progress, setProgress] = useState(45)
  const [isLoading, setIsLoading] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleButtonClick = (variant: string) => {
    toast.success(`${variant} 버튼이 클릭되었습니다`)
  }

  const handleLoadingClick = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast.success("로딩 완료!")
    }, 2000)
  }

  return (
    <div>
      <PageHeader
        title="컴포넌트 쇼케이스"
        description="shadcn/ui 기반의 다양한 UI 컴포넌트들을 확인해보세요."
      />

      <Tabs defaultValue="buttons" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="buttons">버튼</TabsTrigger>
          <TabsTrigger value="inputs">입력</TabsTrigger>
          <TabsTrigger value="display">표시</TabsTrigger>
          <TabsTrigger value="feedback">피드백</TabsTrigger>
          <TabsTrigger value="overlay">오버레이</TabsTrigger>
        </TabsList>

        {/* 버튼 섹션 */}
        <TabsContent value="buttons" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>버튼 Variants</CardTitle>
              <CardDescription>
                다양한 스타일의 버튼 컴포넌트입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Button onClick={() => handleButtonClick("Default")}>
                Default
              </Button>
              <Button
                variant="secondary"
                onClick={() => handleButtonClick("Secondary")}
              >
                Secondary
              </Button>
              <Button
                variant="destructive"
                onClick={() => handleButtonClick("Destructive")}
              >
                Destructive
              </Button>
              <Button
                variant="outline"
                onClick={() => handleButtonClick("Outline")}
              >
                Outline
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleButtonClick("Ghost")}
              >
                Ghost
              </Button>
              <Button variant="link" onClick={() => handleButtonClick("Link")}>
                Link
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>버튼 크기</CardTitle>
              <CardDescription>다양한 크기의 버튼입니다.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-4">
              <Button size="sm" onClick={() => handleButtonClick("Small")}>
                Small
              </Button>
              <Button onClick={() => handleButtonClick("Default")}>
                Default
              </Button>
              <Button size="lg" onClick={() => handleButtonClick("Large")}>
                Large
              </Button>
              <Button
                size="icon"
                onClick={() => handleButtonClick("Icon")}
                aria-label="Add"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>버튼 상태</CardTitle>
              <CardDescription>
                로딩, 비활성화 등의 버튼 상태입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-4">
              <Button onClick={handleLoadingClick} disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? "로딩 중..." : "클릭하세요"}
              </Button>
              <Button disabled>비활성화</Button>
              <Button variant="outline">
                <Mail className="mr-2 h-4 w-4" />
                아이콘과 함께
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 입력 섹션 */}
        <TabsContent value="inputs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>텍스트 입력</CardTitle>
              <CardDescription>
                Input, Textarea 컴포넌트입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">비밀번호</Label>
                  <Input id="password" type="password" placeholder="••••••••" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="search">검색</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="search" className="pl-10" placeholder="검색어 입력..." />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">메시지</Label>
                <Textarea
                  id="message"
                  placeholder="메시지를 입력하세요..."
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>선택 컴포넌트</CardTitle>
              <CardDescription>
                Select, Checkbox, Radio, Switch 컴포넌트입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Select</Label>
                <Select>
                  <SelectTrigger className="w-full md:w-[240px]">
                    <SelectValue placeholder="옵션 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="option1">옵션 1</SelectItem>
                    <SelectItem value="option2">옵션 2</SelectItem>
                    <SelectItem value="option3">옵션 3</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Checkbox</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" />
                    <Label htmlFor="terms" className="font-normal">
                      이용약관에 동의합니다
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="marketing" />
                    <Label htmlFor="marketing" className="font-normal">
                      마케팅 수신에 동의합니다
                    </Label>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Radio Group</Label>
                <RadioGroup defaultValue="option1">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option1" id="r1" />
                    <Label htmlFor="r1" className="font-normal">
                      옵션 1
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option2" id="r2" />
                    <Label htmlFor="r2" className="font-normal">
                      옵션 2
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="option3" id="r3" />
                    <Label htmlFor="r3" className="font-normal">
                      옵션 3
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <Separator />

              <div className="flex items-center space-x-2">
                <Switch id="airplane-mode" />
                <Label htmlFor="airplane-mode">비행기 모드</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 표시 섹션 */}
        <TabsContent value="display" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Badge</CardTitle>
              <CardDescription>상태나 카테고리를 표시합니다.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Avatar</CardTitle>
              <CardDescription>사용자 프로필 이미지입니다.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-4">
              <Avatar>
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Progress</CardTitle>
              <CardDescription>진행 상태를 표시합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={progress} className="w-full" />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setProgress(Math.max(0, progress - 10))}
                >
                  -10
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setProgress(Math.min(100, progress + 10))}
                >
                  +10
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Skeleton</CardTitle>
              <CardDescription>로딩 상태를 표시합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 피드백 섹션 */}
        <TabsContent value="feedback" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Toast</CardTitle>
              <CardDescription>
                알림 메시지를 표시합니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Button onClick={() => toast("기본 알림입니다")}>
                기본 Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.success("성공했습니다!")}
              >
                성공 Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.error("오류가 발생했습니다")}
              >
                에러 Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.info("정보 알림입니다")}
              >
                정보 Toast
              </Button>
              <Button
                variant="outline"
                onClick={() => toast.warning("경고 알림입니다")}
              >
                경고 Toast
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alert</CardTitle>
              <CardDescription>중요한 메시지를 표시합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>알림</AlertTitle>
                <AlertDescription>
                  이것은 기본 알림 메시지입니다.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>오류</AlertTitle>
                <AlertDescription>
                  문제가 발생했습니다. 다시 시도해주세요.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 오버레이 섹션 */}
        <TabsContent value="overlay" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Dialog</CardTitle>
              <CardDescription>모달 다이얼로그입니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button>Dialog 열기</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Dialog 제목</DialogTitle>
                    <DialogDescription>
                      이것은 Dialog의 설명입니다. 사용자에게 중요한 정보를
                      표시하거나 확인을 요청할 때 사용합니다.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p className="text-sm text-muted-foreground">
                      여기에 Dialog 내용이 들어갑니다.
                    </p>
                  </div>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setDialogOpen(false)}
                    >
                      취소
                    </Button>
                    <Button
                      onClick={() => {
                        toast.success("확인되었습니다")
                        setDialogOpen(false)
                      }}
                    >
                      확인
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Card 예시</CardTitle>
              <CardDescription>
                Card 컴포넌트의 다양한 활용 예시입니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">알림 카드</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      새로운 메시지가 3개 있습니다.
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => toast.info("메시지를 확인합니다")}
                    >
                      <Check className="mr-2 h-4 w-4" />
                      확인하기
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">삭제 확인</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      이 항목을 삭제하시겠습니까?
                    </p>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => toast("취소되었습니다")}
                    >
                      취소
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      className="flex-1"
                      onClick={() => toast.error("삭제되었습니다")}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      삭제
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
