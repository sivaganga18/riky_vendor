import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { colors } from '../../../stylesheet/styles';
import { wp } from '../../../utils/Dimensions';
import TemplateCard from './TemplateCard';
import UploadBrandAssets from './UploadBrandAssets';

const HERO =
  'https://cdn.builder.io/api/v1/image/assets%2F1ba648a6a1694e9aa91b762fb1bf4499%2F9caf0bfbc09b483bb1a79c01fbf1c57f?format=webp&width=800';

type OnboardingStepLite = {
  key: string;
  title: string;
  subtitle: string;
  icon?: string;
  pagesCount: number;
};

type OnboardingLayoutProps = {
  steps: OnboardingStepLite[];
  currentStep: number;
  currentPage: number;
  percent: number;
  pageTitle: string;
  pageBody: string;
  completedKeys: string[];
  onSelectStep: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
  onFinish: () => void;
};

export default function OnboardingLayout({
  steps,
  currentStep,
  currentPage,
  percent,
  pageTitle,
  pageBody,
  completedKeys,
  onSelectStep,
  onBack,
  onNext,
  onFinish,
}: OnboardingLayoutProps) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.progressRow}>
        <Text style={styles.stepText}>Step 1 of 4</Text>
        <Text style={styles.stepText}>0% Complete</Text>
      </View>

      <Text style={styles.title}>Welcome!</Text>
      <Text style={styles.subtitle}>
        Let’s set up your store and get you selling worldwide
      </Text>

      <View style={styles.navRow}>
        <View style={[styles.pill, styles.pillActive]}>
          <Text style={styles.pillTextActive}>Store Creation</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Products</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Business Verification</Text>
        </View>
        <View style={styles.pill}>
          <Text style={styles.pillText}>Subscription & Payments</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <View style={styles.iconBox}>
          <Text style={{ fontSize: 16 }}>📱</Text>
        </View>
        <Text style={styles.sectionTitle}>Store Creation</Text>
      </View>

      <View style={styles.templateHeader}>
        <Text style={styles.smallTitle}>Choose Your Store Template</Text>
      </View>

      <Text style={styles.description}>
        Select a design template that matches your brand style
      </Text>

      <View style={{ marginTop: 12 }}>
        <TemplateCard
          title="Modern Marketplace"
          description="Clean, professional design perfect for all product types"
          iconType="desktop"
        />

        <TemplateCard
          title="Creative Boutique"
          description="Artistic layout ideal for creative and handmade products"
          iconType="palette"
        />
      </View>

      <UploadBrandAssets />

      <Image source={{ uri: HERO }} style={styles.hero} resizeMode="cover" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: wp(5),
    backgroundColor: colors.white,
    paddingTop: wp(20),
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: wp(2),
  },
  stepText: {
    fontSize: wp(3),
    color: colors.secondaryTextColor,
  },
  title: {
    fontSize: wp(6),
    fontWeight: '800',
    color: colors.textColor,
    textAlign: 'center',
    marginTop: wp(1),
  },
  subtitle: {
    fontSize: wp(3.25),
    color: colors.secondaryTextColor,
    textAlign: 'center',
    marginTop: wp(1.5),
  },
  navRow: {
    flexDirection: 'row',
    marginTop: wp(3.5),
    gap: wp(2),
  },
  pill: {
    paddingVertical: wp(2),
    paddingHorizontal: wp(3),
    borderRadius: wp(12.5),
    backgroundColor: '#EEF2FF',
    marginRight: wp(2),
  },
  pillActive: {
    backgroundColor: '#2563EB',
  },
  pillText: {
    fontSize: wp(3.25),
    color: '#475569',
  },
  pillTextActive: {
    fontSize: wp(3.25),
    color: colors.white,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: wp(4.5),
    gap: wp(2.5),
  },
  iconBox: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(2),
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: wp(4.5),
    fontWeight: '700',
    color: colors.textColor,
  },
  templateHeader: {
    marginTop: wp(3),
  },
  smallTitle: {
    fontSize: wp(3.5),
    fontWeight: '600',
    color: colors.textColor,
  },
  description: {
    fontSize: wp(3.25),
    color: colors.secondaryTextColor,
    marginTop: wp(1.5),
  },
  hero: {
    height: wp(45),
    width: '100%',
    borderRadius: wp(3),
    marginTop: wp(4.5),
  },
});
