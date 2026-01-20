"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { PageHeader } from "@/components/shared/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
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
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  contactSchema,
  type ContactFormData,
  registerSchema,
  type RegisterFormData,
} from "@/lib/validations/auth"
import { Loader2 } from "lucide-react"
import { useState } from "react"

export default function FormsPage() {
  const [isContactLoading, setIsContactLoading] = useState(false)
  const [isRegisterLoading, setIsRegisterLoading] = useState(false)

  const contactForm = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  const onContactSubmit = async (data: ContactFormData) => {
    setIsContactLoading(true)
    // 실제 API 호출 시뮬레이션
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsContactLoading(false)
    toast.success("문의가 접수되었습니다!", {
      description: `${data.name}님의 문의를 확인했습니다.`,
    })
    contactForm.reset()
  }

  const onRegisterSubmit = async (data: RegisterFormData) => {
    setIsRegisterLoading(true)
    // 실제 API 호출 시뮬레이션
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsRegisterLoading(false)
    toast.success("회원가입이 완료되었습니다!", {
      description: `${data.email}로 인증 메일이 발송되었습니다.`,
    })
    registerForm.reset()
  }

  return (
    <div>
      <PageHeader
        title="폼 샘플"
        description="React Hook Form + Zod를 활용한 폼 유효성 검사 예제입니다."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 문의 폼 */}
        <Card>
          <CardHeader>
            <CardTitle>문의하기</CardTitle>
            <CardDescription>
              궁금한 점이 있으시면 문의해주세요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...contactForm}>
              <form
                onSubmit={contactForm.handleSubmit(onContactSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={contactForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이름</FormLabel>
                      <FormControl>
                        <Input placeholder="홍길동" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이메일</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="example@email.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>제목</FormLabel>
                      <FormControl>
                        <Input placeholder="문의 제목을 입력하세요" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={contactForm.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>메시지</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="문의 내용을 입력하세요"
                          rows={4}
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        최소 10자 이상 입력해주세요.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isContactLoading}
                >
                  {isContactLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isContactLoading ? "전송 중..." : "문의하기"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* 회원가입 폼 */}
        <Card>
          <CardHeader>
            <CardTitle>회원가입</CardTitle>
            <CardDescription>
              새 계정을 만들어 서비스를 이용하세요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...registerForm}>
              <form
                onSubmit={registerForm.handleSubmit(onRegisterSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={registerForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이름</FormLabel>
                      <FormControl>
                        <Input placeholder="홍길동" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이메일</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="example@email.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>비밀번호</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormDescription>
                        최소 8자 이상 입력해주세요.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={registerForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>비밀번호 확인</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isRegisterLoading}
                >
                  {isRegisterLoading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isRegisterLoading ? "가입 중..." : "회원가입"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* 설문조사 폼 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>설문조사</CardTitle>
            <CardDescription>
              다양한 입력 컴포넌트를 활용한 설문조사 예제입니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault()
                toast.success("설문이 제출되었습니다!")
              }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">직업</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="직업을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="developer">개발자</SelectItem>
                      <SelectItem value="designer">디자이너</SelectItem>
                      <SelectItem value="pm">기획자</SelectItem>
                      <SelectItem value="student">학생</SelectItem>
                      <SelectItem value="other">기타</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">경력</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="경력을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-1">1년 미만</SelectItem>
                      <SelectItem value="1-3">1-3년</SelectItem>
                      <SelectItem value="3-5">3-5년</SelectItem>
                      <SelectItem value="5-10">5-10년</SelectItem>
                      <SelectItem value="10+">10년 이상</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium">
                  관심 있는 기술 (복수 선택 가능)
                </label>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {[
                    "React",
                    "Vue",
                    "Angular",
                    "Svelte",
                    "Next.js",
                    "Nuxt",
                    "TypeScript",
                    "Node.js",
                  ].map((tech) => (
                    <div key={tech} className="flex items-center space-x-2">
                      <Checkbox id={tech} />
                      <label htmlFor={tech} className="text-sm font-normal">
                        {tech}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">추가 의견</label>
                <Textarea
                  placeholder="자유롭게 의견을 남겨주세요"
                  rows={4}
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="agree" />
                <label htmlFor="agree" className="text-sm font-normal">
                  개인정보 수집 및 이용에 동의합니다
                </label>
              </div>

              <Button type="submit">설문 제출하기</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
