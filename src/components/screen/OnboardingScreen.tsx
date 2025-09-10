import React, { useMemo, useState } from 'react';
import ContainerView from '../common/ContainerView';
import OnboardingLayout from '../screenComponents/Onboarding/OnboardingLayout';

type OnboardingStepLite = {
  key: string;
  title: string;
  subtitle: string;
  icon?: string;
  pagesCount: number;
};

type Page = { title: string; body: string };
type Step = {
  key: string;
  title: string;
  subtitle: string;
  icon?: string;
  pages: Page[];
};

const STEPS: Step[] = [
  {
    key: 'store',
    title: 'Store Creation',
    subtitle: 'Design your amazing store',
    icon: '🏬',
    pages: [
      {
        title: 'Store Info',
        body: 'Enter your store name, country and timezone.',
      },
      {
        title: 'Theme',
        body: 'Pick a theme color and layout for your storefront.',
      },
    ],
  },
  {
    key: 'products',
    title: 'Products',
    subtitle: 'Add products with AI',
    icon: '📦',
    pages: [
      {
        title: 'Add First Product',
        body: 'Start with your first product listing.',
      },
    ],
  },
  {
    key: 'verification',
    title: 'Business Verification',
    subtitle: 'Business & identity verification',
    icon: '✅',
    pages: [
      {
        title: 'Verify Business',
        body: 'Upload required documents to verify your business.',
      },
    ],
  },
  {
    key: 'billing',
    title: 'Subscription and Payments',
    subtitle: 'Choose plan & setup payments',
    icon: '💳',
    pages: [
      {
        title: 'Pick a Plan',
        body: 'Choose a subscription plan that fits your need.',
      },
      {
        title: 'Setup Payments',
        body: 'Connect your payment provider to start selling.',
      },
    ],
  },
];

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const totalPages = useMemo(
    () => STEPS.reduce((sum, s) => sum + s.pages.length, 0),
    [],
  );
  const completedPages = useMemo(() => {
    let count = 0;
    for (let i = 0; i < currentStep; i++) count += STEPS[i].pages.length;
    count += currentPage; // pages completed in current step
    return count;
  }, [currentStep, currentPage]);
  const percent = Math.round((completedPages / totalPages) * 100);

  const step = STEPS[currentStep];
  const page = step.pages[currentPage];

  const goToStep = (i: number) => {
    setCurrentStep(i);
    setCurrentPage(0);
  };

  const onNext = () => {
    if (currentPage < step.pages.length - 1) {
      setCurrentPage(p => p + 1);
      return;
    }
    // step finished
    setCompletedSteps(prev => new Set(prev).add(step.key));
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(s => s + 1);
      setCurrentPage(0);
    }
  };

  const onBack = () => {
    if (currentPage > 0) setCurrentPage(p => p - 1);
    else if (currentStep > 0) {
      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      setCurrentPage(STEPS[prevStep].pages.length - 1);
    }
  };

  const onFinish = () => {
    // Placeholder: you can navigate to Home or Dashboard after onboarding
    // For now, just mark all completed
    setCompletedSteps(new Set(STEPS.map(s => s.key)));
  };

  const stepsLite: OnboardingStepLite[] = useMemo(
    () =>
      STEPS.map(s => ({
        key: s.key,
        title: s.title,
        subtitle: s.subtitle,
        icon: s.icon,
        pagesCount: s.pages.length,
      })),
    [],
  );

  return (
    <ContainerView>
      <OnboardingLayout
        steps={stepsLite}
        currentStep={currentStep}
        currentPage={currentPage}
        percent={percent}
        pageTitle={page.title}
        pageBody={page.body}
        completedKeys={[...completedSteps]}
        onSelectStep={goToStep}
        onBack={onBack}
        onNext={onNext}
        onFinish={onFinish}
      />
    </ContainerView>
  );
}
