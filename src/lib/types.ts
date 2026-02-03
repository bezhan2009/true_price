import type {
  ClientNeeds as GenkitClientNeeds,
  CraftspersonProfile as GenkitCraftspersonProfile,
} from "@/ai/flows/match-clients-with-craftspeople";
import type { GenerateProductDescriptionsOutput } from "@/ai/flows/generate-product-descriptions";
import type { AutomatedPricingRecommendationsOutput } from "@/ai/flows/automated-pricing-recommendations";
import type { MatchOutput } from "@/ai/flows/match-clients-with-craftspeople";
import type { ChatOutput, ChatInput as GenkitChatInput } from "@/ai/flows/chat";

export type ClientNeeds = GenkitClientNeeds;
export type CraftspersonProfile = GenkitCraftspersonProfile;
export type ContentGenerationResult = GenerateProductDescriptionsOutput;
export type PricingResult = AutomatedPricingRecommendationsOutput;
export type ClientMatchingResult = MatchOutput;
export type ChatResult = ChatOutput;
export type ChatInput = GenkitChatInput;

export interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label?: string;
}
