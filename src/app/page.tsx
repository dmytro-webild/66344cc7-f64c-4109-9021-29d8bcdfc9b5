"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { Shield, Lightbulb, Users, AlertTriangle, TrendingUp, Mail, AlertCircle, CheckCircle, Lock, Key, Eye, RefreshCw, BarChart3, Award, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="compact"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="CyberGuard"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Learn", id: "about" },
            { name: "Resources", id: "features" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{ text: "Get Started", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitTestimonial
          title="Protect What Matters: Master Cybersecurity Today"
          description="Cybersecurity threats evolve daily. Our comprehensive awareness platform equips you with essential knowledge to recognize threats, protect your data, and stay secure online. Join thousands who've already taken control of their digital safety."
          tag="Security Awareness"
          tagIcon={Shield}
          tagAnimation="slide-up"
          buttons={[
            { text: "Start Learning", href: "#features" },
            { text: "Explore Resources", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "aurora" }}
          testimonials={[
            {
              name: "Sarah Chen",              handle: "@sarahchen",              testimonial: "Finally understand what phishing really means. This platform made security simple and practical.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-headshot-portrait-of-a-conf-1774019957115-4b8295e7.png",              imageAlt: "Professional headshot portrait of a confident female tech professional named Sarah Chen, wearing bus"
            },
            {
              name: "Michael Roberts",              handle: "@mroberts_tech",              testimonial: "The real-world scenarios helped our team recognize actual threats. Worth every moment.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-headshot-portrait-of-a-male-1774019957345-be38114d.png",              imageAlt: "Professional headshot portrait of a male security professional named Michael Roberts, wearing busine"
            },
            {
              name: "Jessica Liu",              handle: "@jliu_security",              testimonial: "Best investment in employee training. Our incident reports dropped 60% within months.",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-headshot-portrait-of-a-fema-1774019956902-df03dea5.png",              imageAlt: "Professional headshot portrait of a female security officer named Jessica Liu, wearing business atti"
            }
          ]}
          testimonialRotationInterval={5000}
          mediaAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/a-modern-cybersecurity-dashboard-interfa-1774019959460-92a798e7.png"
          imageAlt="Cybersecurity protection interface"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Why Cybersecurity Awareness Matters"
          metrics={[
            { icon: Users, label: "Global Threats Daily", value: "350,000+" },
            { icon: AlertTriangle, label: "Breach Cost Average", value: "$4.29M" },
            { icon: TrendingUp, label: "Ransomware Attacks", value: "+37% YoY" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBento
          title="Comprehensive Security Education"
          description="Master the skills and knowledge needed to identify threats, protect sensitive information, and build a culture of security awareness in your organization."
          tag="Key Resources"
          tagIcon={Lightbulb}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              title: "Phishing Recognition",              description: "Learn to identify sophisticated phishing attacks and social engineering tactics before they compromise your systems.",              bentoComponent: "icon-info-cards",              items: [
                { icon: Mail, label: "Email Threats", value: "Detection" },
                { icon: AlertCircle, label: "Red Flags", value: "Identification" },
                { icon: CheckCircle, label: "Best Practices", value: "Implementation" }
              ]
            },
            {
              title: "Password Security",              description: "Master strong password creation, multi-factor authentication, and secure credential management strategies.",              bentoComponent: "3d-stack-cards",              items: [
                { icon: Lock, title: "Strong Passwords", subtitle: "Length & Complexity", detail: "12+ characters with mixed case, numbers, symbols" },
                { icon: Key, title: "MFA Protection", subtitle: "Multi-Factor Auth", detail: "Add extra layer of security with verification" },
                { icon: Shield, title: "Credential Management", subtitle: "Secure Storage", detail: "Use password managers to safely store login info" }
              ]
            },
            {
              title: "Security Checklist",              description: "Understand data classification, encryption, and compliance requirements for protecting sensitive information.",              bentoComponent: "3d-task-list",              items: [
                { icon: Lock, label: "Encrypt Sensitive Data", time: "Always" },
                { icon: Eye, label: "Review Access Controls", time: "Weekly" },
                { icon: RefreshCw, label: "Update Security Training", time: "Quarterly" }
              ]
            },
            {
              title: "Incident Response",              description: "Know exactly what to do when a security incident occurs—from immediate actions to reporting procedures.",              bentoComponent: "timeline",              heading: "Response Protocol",              subheading: "Step-by-step incident management",              items: [
                { label: "Detect", detail: "Identify unusual activity immediately" },
                { label: "Report", detail: "Alert your security team without delay" },
                { label: "Contain", detail: "Isolate affected systems to prevent spread" }
              ],
              completedLabel: "Resolved"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="Impact by the Numbers"
          description="See how cybersecurity awareness transforms organizations and protects individuals globally."
          tag="Real Results"
          tagIcon={BarChart3}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="bento-grid"
          metrics={[
            { id: "1", value: "99%", description: "Threat Prevention Rate" },
            { id: "2", value: "87%", description: "User Compliance Increase" },
            { id: "3", value: "65%", description: "Incident Reduction" },
            { id: "4", value: "1M+", description: "People Trained Globally" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="Trusted by Security Leaders"
          description="Organizations worldwide rely on our cybersecurity awareness platform to protect their teams and reduce breach risks."
          tag="Success Stories"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Alex Thompson",              date: "2 months ago",              title: "CISO at Fortune 500 Tech",              quote: "Reduced phishing click rates from 8% to 1.2% within 90 days. This platform transformed our security culture.",              tag: "Enterprise",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-corporate-headshot-of-alex--1774019957136-f9a153ac.png",              avatarAlt: "Professional corporate headshot of Alex Thompson, male CISO, wearing executive business attire with ",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/office-environment-showing-cybersecurity-1774019958396-660b0061.png",              imageAlt: "Office environment showing cybersecurity team monitoring systems on multiple screens displaying thre"
            },
            {
              id: "2",              name: "Patricia Gonzalez",              date: "1 month ago",              title: "Security Director at Healthcare Org",              quote: "HIPAA compliance training made simple. Our team understands data protection requirements like never before.",              tag: "Healthcare",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-headshot-of-patricia-gonzal-1774019957830-56cf685b.png",              avatarAlt: "Professional headshot of Patricia Gonzalez, female healthcare security director, in business profess",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/healthcare-facility-security-meeting-sho-1774019959212-471d2e03.png",              imageAlt: "Healthcare facility security meeting showing compliance training materials and data protection docum"
            },
            {
              id: "3",              name: "James Chen",              date: "3 weeks ago",              title: "IT Manager at Mid-Market Finance",              quote: "Outstanding ROI. Prevented 15+ attempted breaches through employee awareness. Highly recommended.",              tag: "Finance",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-corporate-headshot-of-james-1774019956500-d12b263b.png",              avatarAlt: "Professional corporate headshot of James Chen, male IT manager, wearing business casual attire with ",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/financial-services-office-showing-secure-1774019957889-4cfc3467.png",              imageAlt: "Financial services office showing secure workspace with monitors displaying analytics and financial "
            },
            {
              id: "4",              name: "Sophia Rodriguez",              date: "2 weeks ago",              title: "Compliance Officer at Legal Firm",              quote: "The real-world scenarios in your training actually resonate with staff. Client trust and our reputation have improved.",              tag: "Legal",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-headshot-of-sophia-rodrigue-1774019956956-898645a4.png",              avatarAlt: "Professional headshot of Sophia Rodriguez, female compliance officer in legal sector, wearing busine",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/law-office-conference-room-setting-with--1774019957436-2c9544a8.png",              imageAlt: "Law office conference room setting with security training materials and compliance documents visible"
            },
            {
              id: "5",              name: "David Park",              date: "10 days ago",              title: "Head of Security at SaaS Startup",              quote: "Scaled our security training effortlessly from 50 to 500 employees. Platform is intuitive and comprehensive.",              tag: "Startup",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-corporate-headshot-of-david-1774019956993-b1c01414.png",              avatarAlt: "Professional corporate headshot of David Park, male head of security at startup, wearing business ca",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/modern-startup-office-with-team-collabor-1774019957726-12fb7e13.png",              imageAlt: "Modern startup office with team collaboration space showing cybersecurity training monitors and inte"
            },
            {
              id: "6",              name: "Emma Watson",              date: "1 week ago",              title: "Risk Management at Insurance Corp",              quote: "Data shows measurable reduction in security incidents. Investment in awareness training paid off immediately.",              tag: "Insurance",              avatarSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/professional-headshot-of-emma-watson-fem-1774019957025-54297e50.png",              avatarAlt: "Professional headshot of Emma Watson, female risk management professional, in business professional ",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BDNZqt4kbiMOX9kk7YXHy3yFxE/corporate-insurance-office-showing-secur-1774019957652-f5bf9395.png",              imageAlt: "Corporate insurance office showing secure data management systems and risk assessment displays. Prof"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Common Questions"
          sideDescription="Everything you need to know about cybersecurity awareness training."
          faqsAnimation="slide-up"
          useInvertedBackground={false}
          textPosition="left"
          faqs={[
            {
              id: "1",              title: "What is cybersecurity awareness?",              content: "Cybersecurity awareness is understanding security risks and best practices to protect yourself and your organization. It includes recognizing phishing, using strong passwords, protecting data, and responding to incidents appropriately."
            },
            {
              id: "2",              title: "How long does training take?",              content: "Our training modules are flexible and self-paced. Most users complete core training in 2-4 hours, with optional advanced modules available. Reinforcement training takes 30 minutes monthly."
            },
            {
              id: "3",              title: "Is this suitable for non-technical staff?",              content: "Absolutely. Our platform is designed for everyone regardless of technical skill. We use simple language, real-world examples, and interactive scenarios that make security concepts accessible and memorable."
            },
            {
              id: "4",              title: "Can we track employee progress?",              content: "Yes. Organizations get comprehensive dashboards showing completion rates, assessment scores, phishing simulation performance, and compliance metrics. Detailed reporting helps identify training needs."
            },
            {
              id: "5",              title: "What happens if someone falls for a phishing simulation?",              content: "Failed phishing simulations trigger additional targeted training. No penalties—the goal is learning. Repeated simulations help reinforce best practices until users consistently recognize threats."
            },
            {
              id: "6",              title: "Do you provide certificates?",              content: "Yes. Users receive completion certificates upon finishing training modules, which can be valuable for compliance documentation, insurance requirements, and demonstrating security commitment."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Ready to Protect?"
          tagIcon={Zap}
          tagAnimation="slide-up"
          title="Transform Your Security Culture Today"
          description="Join leading organizations protecting their teams with comprehensive cybersecurity awareness training. Start with a personalized demo or free assessment."
          buttons={[
            { text: "Schedule Demo", href: "#" },
            { text: "Free Assessment", href: "#" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Product",              items: [
                { label: "Features", href: "#features" },
                { label: "Training Modules", href: "#features" },
                { label: "Assessments", href: "#features" },
                { label: "Reporting", href: "#features" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "Learning Hub", href: "#" },
                { label: "Security Blog", href: "#" },
                { label: "Threat Intelligence", href: "#" },
                { label: "Webinars", href: "#" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Contact", href: "#contact" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Compliance", href: "#" },
                { label: "Certifications", href: "#" }
              ]
            }
          ]}
          bottomLeftText="© 2024 CyberGuard. All rights reserved."
          bottomRightText="Protecting digital futures worldwide."
        />
      </div>
    </ThemeProvider>
  );
}
