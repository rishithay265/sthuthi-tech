import { Route, Routes } from "react-router-dom"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { ScrollToTop } from "@/components/site/scroll-to-top"
import { HomePage } from "@/pages/home"
import { CertificationsIndexPage } from "@/pages/certifications-index"
import { CertificationDetailPage } from "@/pages/certification-detail"
import { ClaudeCodeTeamsPage } from "@/pages/claude-code-teams"
import { ClaudeCodeStudentsPage } from "@/pages/claude-code-students"
import { CompareIndexPage } from "@/pages/compare"
import { ComparePage } from "@/pages/compare/compare-page"
import { CaseStudyPage } from "@/pages/case-study"
import { CaseStudiesIndexPage } from "@/pages/case-studies-index"
import { IndiaIndexPage } from "@/pages/india-index"
import { IndiaPageView } from "@/pages/india-page"
import { CustomCertificationPage } from "@/pages/custom-certification"
import { AboutPage } from "@/pages/about"
import { ResourcesPage } from "@/pages/resources"
import { AiSkillsAssessmentPage } from "@/pages/ai-skills-assessment"
import { VerifyPage } from "@/pages/verify"
import { ClientsPage } from "@/pages/clients"
import { ClientDetailPage } from "@/pages/client-detail"
import { ContactPage } from "@/pages/contact"
import { CheckoutSuccessPage } from "@/pages/checkout-success"
import { BlogIndexPage } from "@/pages/blog"
import { BlogPostPage } from "@/pages/blog/post"
import { PrivacyPolicyPage } from "@/pages/legal/privacy-policy"
import { TermsOfServicePage } from "@/pages/legal/terms-of-service"
import { CookiePolicyPage } from "@/pages/legal/cookie-policy"
import { NotFoundPage } from "@/pages/not-found"

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/certifications" element={<CertificationsIndexPage />} />
          <Route path="/certifications/claude-code" element={<ClaudeCodeTeamsPage />} />
          <Route path="/certifications/claude-code-students" element={<ClaudeCodeStudentsPage />} />
          <Route path="/certifications/:slug" element={<CertificationDetailPage />} />
          <Route path="/compare" element={<CompareIndexPage />} />
          <Route path="/compare/:slug" element={<ComparePage />} />
          <Route path="/india" element={<IndiaIndexPage />} />
          <Route path="/india/:slug" element={<IndiaPageView />} />
          <Route path="/custom-certification" element={<CustomCertificationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/ai-skills-assessment" element={<AiSkillsAssessmentPage />} />
          <Route path="/verify" element={<VerifyPage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/case-studies" element={<CaseStudiesIndexPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
          <Route path="/clients/:slug" element={<ClientDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
          <Route path="/blog" element={<BlogIndexPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/legal/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/legal/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/legal/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
