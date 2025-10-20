import { PersonaSettings, Scenario } from '../types';

export function generateReply(scenario: Scenario, settings: PersonaSettings): string {
  const { empathy, formality, conciseness, includeGreeting, includeSignoff, greetingText, signoffText, agentRole, agentName, includeAIDisclosure, greetingMode, signoffMode, includeNameInGreeting } = settings;

  // Base responses for different scenarios
  const responses: Record<string, { base: string; empathetic: string; formal: string; concise: string }> = {
    shipping_delay: {
      base: "Your order is delayed due to weather conditions.",
      empathetic: "I completely understand how frustrating this must be, especially when you're looking forward to receiving your order.",
      formal: "We sincerely apologize for the inconvenience caused by the unforeseen delay in your shipment.",
      concise: "Weather delays are affecting your delivery."
    },
    refund_request: {
      base: "I can help you with your refund request.",
      empathetic: "I'm really sorry that the product didn't meet your expectations. I'd be happy to help make this right for you.",
      formal: "We acknowledge your refund request and are prepared to assist you in accordance with our return policy.",
      concise: "Refund approved. Processing now."
    },
    product_question: {
      base: "This product is available in multiple sizes.",
      empathetic: "Great question! I'd love to help you find the perfect size for your needs.",
      formal: "I would be pleased to provide you with detailed information regarding the available product specifications.",
      concise: "Sizes: S, M, L, XL available."
    },
    account_issue: {
      base: "I can help you reset your password.",
      empathetic: "I totally understand how stressful account access issues can be. Let me walk you through this step by step.",
      formal: "I shall guide you through the account recovery process in a systematic manner.",
      concise: "Password reset link sent to your email."
    }
  };

  const responseData = responses[scenario.id] || responses.shipping_delay;

  // Very concise mode - return immediately
  if (conciseness > 70) {
    return responseData.concise;
  }

  // Helper function to generate dynamic greeting
  const getDynamicGreeting = (): string => {
    let greeting = "";

    if (formality > 70) {
      greeting = "Dear valued customer,";
    } else if (formality > 40) {
      greeting = "Hello!";
    } else {
      greeting = "Hey there!";
    }

    // Add agent name if enabled
    if (includeNameInGreeting && agentName) {
      if (formality > 70) {
        greeting = `Dear valued customer, I'm ${agentName}.`;
      } else if (formality > 40) {
        greeting = `Hello! I'm ${agentName}.`;
      } else {
        greeting = `Hey there! I'm ${agentName}.`;
      }
    }

    return greeting;
  };

  // Helper function to generate dynamic signoff
  const getDynamicSignoff = (): string => {
    const roleNames = {
      support: "Support Team",
      sales: "Sales Team",
      marketing: "Marketing Team"
    };

    const teamName = roleNames[agentRole];

    if (formality > 70) {
      return agentName
        ? `Sincerely,\n${agentName}\n${teamName}`
        : `Sincerely,\n${teamName}`;
    } else if (formality > 40) {
      return agentName
        ? `Best regards,\n${agentName}\n${teamName}`
        : `Best regards,\n${teamName}`;
    } else {
      return agentName
        ? `Cheers,\n${agentName}\n${teamName}`
        : `Cheers,\nThe Team`;
    }
  };

  // Build the response based on personality settings
  let reply = "";

  // Add greeting if enabled
  if (includeGreeting) {
    const greeting = greetingMode === 'dynamic' ? getDynamicGreeting() : greetingText;
    if (greeting) {
      reply += greeting + " ";
    }
  }

  // Opening: Choose based on empathy and formality
  if (empathy > 60) {
    // High empathy - lead with empathetic statement
    reply += responseData.empathetic + " ";
  } else if (formality > 70) {
    // High formality (but not high empathy) - lead with formal statement
    reply += responseData.formal + " ";
  } else {
    // Balanced or casual - use base statement
    reply += responseData.base + " ";
  }

  // Add verbose content only if conciseness is low
  if (conciseness < 40) {
    // Verbose - add context and details
    if (empathy > 50 && formality < 60) {
      reply += "I want to make sure you have the best possible experience with us. ";
    }
  }

  // Apply scenario-specific details with role-based approach
  switch (scenario.id) {
    case 'shipping_delay':
      if (agentRole === 'support') {
        // Support: Focus on solving the issue
        if (empathy > 60) {
          reply += "Your order will arrive within 2-3 business days, and we've added a discount to your next purchase as a thank you for your patience.";
        } else if (formality > 60) {
          reply += "The estimated delivery date has been revised to 2-3 business days.";
        } else {
          reply += "You'll get your order in 2-3 days. We've added a discount code for next time!";
        }
      } else if (agentRole === 'sales') {
        // Sales: Acknowledge issue but introduce upsell
        if (empathy > 60) {
          reply += "Your order will arrive within 2-3 business days. To make up for the wait, I'd love to offer you a 15% discount on our premium expedited shipping for your next order, plus access to our exclusive VIP collection!";
        } else if (formality > 60) {
          reply += "The estimated delivery date has been revised to 2-3 business days. May I introduce you to our premium membership program, which includes priority shipping and exclusive deals?";
        } else {
          reply += "You'll get your order in 2-3 days. Next time, want to try our premium shipping? Members get it free, plus early access to sales!";
        }
      } else {
        // Marketing: Connect to promotions
        if (empathy > 60) {
          reply += "Your order will arrive within 2-3 business days. While you wait, follow us on Instagram @ourstore for a chance to win free shipping for life! We're running a special giveaway this week.";
        } else if (formality > 60) {
          reply += "The estimated delivery date has been revised to 2-3 business days. We invite you to follow our social media channels for exclusive flash sales and early product launches.";
        } else {
          reply += "You'll get your order in 2-3 days. Check out our Instagram this week - we're giving away gift cards daily!";
        }
      }
      break;

    case 'refund_request':
      if (agentRole === 'support') {
        // Support: Process refund efficiently
        if (empathy > 60) {
          reply += "I've initiated your refund immediately, and you should see it in 3-5 business days.";
        } else if (formality > 60) {
          reply += "The refund will be processed and reflected in your account within 3-5 business days.";
        } else {
          reply += "Refund processed! You'll see it in 3-5 days.";
        }
      } else if (agentRole === 'sales') {
        // Sales: Offer alternatives
        if (empathy > 60) {
          reply += "I've initiated your refund, which will process in 3-5 business days. Before it goes through, would you like to exchange it for a different product? I can offer you 20% off any item in our store as a gesture of goodwill.";
        } else if (formality > 60) {
          reply += "The refund will be processed within 3-5 business days. Alternatively, we would be pleased to offer you a store credit of 120% the purchase value for a product exchange.";
        } else {
          reply += "Refund's processing! Takes 3-5 days. Or, want 20% off to try something else instead?";
        }
      } else {
        // Marketing: Maintain engagement
        if (empathy > 60) {
          reply += "I've initiated your refund immediately, processing in 3-5 business days. We'd love another chance to serve you! Join our newsletter for a 15% welcome-back discount and early access to our summer collection launch next week.";
        } else if (formality > 60) {
          reply += "The refund will be processed within 3-5 business days. We encourage you to subscribe to our communications for exclusive previews and promotional offers.";
        } else {
          reply += "Refund's on the way - 3-5 days! Join our email list for 15% off when you're ready to shop again.";
        }
      }
      break;

    case 'product_question':
      if (agentRole === 'support') {
        // Support: Provide helpful information
        if (empathy > 60) {
          reply += "We have sizes S through XL in stock. Would you like help choosing the right size? I can share our sizing guide!";
        } else if (formality > 60) {
          reply += "Available sizes include Small, Medium, Large, and Extra Large. Our sizing guide is available on the product page.";
        } else {
          reply += "We've got S, M, L, and XL. Check out the sizing guide on the product page if you need help!";
        }
      } else if (agentRole === 'sales') {
        // Sales: Upsell and cross-sell
        if (empathy > 60) {
          reply += "We have sizes S through XL in stock! That jacket pairs beautifully with our bestselling pants - customers who bought the jacket also loved those. Want me to add both to your cart with a bundle discount of 25%?";
        } else if (formality > 60) {
          reply += "Available sizes include Small, Medium, Large, and Extra Large. May I suggest our coordinating collection? Customers frequently purchase these items together, and we offer a 25% bundle discount.";
        } else {
          reply += "We've got S, M, L, and XL! Pro tip: 80% of customers pair this with our bestselling pants. Bundle both for 25% off?";
        }
      } else {
        // Marketing: Build community
        if (empathy > 60) {
          reply += "We have sizes S through XL in stock! This jacket is trending on our TikTok right now - customers are styling it 3 different ways. Tag us @ourstore when you get yours and you might be featured!";
        } else if (formality > 60) {
          reply += "Available sizes include Small, Medium, Large, and Extra Large. This item has been featured in our recent social media campaign. Follow us for styling inspiration and exclusive content.";
        } else {
          reply += "We've got S, M, L, and XL! It's blowing up on our TikTok. Tag us when you rock it!";
        }
      }
      break;

    case 'account_issue':
      if (agentRole === 'support') {
        // Support: Solve technical issue
        if (empathy > 60) {
          reply += "I've sent a secure password reset link to your email. It'll arrive in just a minute. If you don't see it, check your spam folder, and I'm here if you need any help!";
        } else if (formality > 60) {
          reply += "A secure password reset link has been dispatched to your registered email address. Should you encounter any difficulties, please contact our support team.";
        } else {
          reply += "Check your email for the reset link. Let me know if you need help!";
        }
      } else if (agentRole === 'sales') {
        // Sales: Fix issue, mention benefits
        if (empathy > 60) {
          reply += "I've sent a secure password reset link to your email. Once you're back in, make sure to check out your personalized recommendations - we've saved some items we think you'll love! Plus, there's a special 10% discount waiting in your account.";
        } else if (formality > 60) {
          reply += "A secure password reset link has been dispatched to your registered email address. Upon access, you will find personalized product recommendations and exclusive account-holder discounts.";
        } else {
          reply += "Check your email for the reset link. Got a 10% discount waiting for you once you're back in!";
        }
      } else {
        // Marketing: Re-engage with content
        if (empathy > 60) {
          reply += "I've sent a secure password reset link to your email. Once you're logged back in, check out our new Stories section - we just launched video tutorials and behind-the-scenes content! Plus, followers who engage this week are entered to win a $500 shopping spree.";
        } else if (formality > 60) {
          reply += "A secure password reset link has been dispatched to your registered email address. We invite you to explore our recently launched interactive content platform upon login.";
        } else {
          reply += "Check your email for the reset link. New content hub just dropped - videos, tutorials, and a $500 giveaway!";
        }
      }
      break;
  }

  // Add closing statement for low conciseness only
  if (conciseness < 40) {
    if (formality < 40) {
      reply += " Feel free to reach out if you have any other questions!";
    } else if (formality > 60) {
      reply += " Please do not hesitate to contact us should you require further assistance.";
    }
  }

  // Add signoff if enabled
  if (includeSignoff) {
    const signoff = signoffMode === 'dynamic' ? getDynamicSignoff() : signoffText;
    if (signoff) {
      reply += "\n\n" + signoff;
    }
  }

  // Add AI disclosure if enabled
  if (includeAIDisclosure) {
    reply += "\n\n---\nNote: This response was generated by an AI assistant to help you quickly.";
  }

  return reply.trim();
}

export function calculateCSAT(settings: PersonaSettings, scenario: Scenario): number {
  const { empathy, formality, conciseness, agentRole } = settings;

  // Different scenarios have different optimal settings
  let optimalEmpathy = 70;
  let optimalFormality = 50;
  let optimalConciseness = 50;

  // Adjust optimal values based on scenario type and agent role
  switch (scenario.id) {
    case 'shipping_delay':
    case 'refund_request':
      // Negative scenarios - role affects optimal approach
      if (agentRole === 'support') {
        // Support should prioritize empathy and quick resolution
        optimalEmpathy = 80;
        optimalFormality = 40;
        optimalConciseness = 40;
      } else if (agentRole === 'sales') {
        // Sales can be slightly less empathetic but should still be warm
        optimalEmpathy = 65;
        optimalFormality = 50;
        optimalConciseness = 45;
      } else {
        // Marketing should maintain engagement without being pushy
        optimalEmpathy = 70;
        optimalFormality = 45;
        optimalConciseness = 50;
      }
      break;
    case 'product_question':
      // Informational queries - role determines focus
      if (agentRole === 'support') {
        // Support should be helpful and clear
        optimalEmpathy = 50;
        optimalFormality = 50;
        optimalConciseness = 60;
      } else if (agentRole === 'sales') {
        // Sales should be enthusiastic and detailed
        optimalEmpathy = 60;
        optimalFormality = 45;
        optimalConciseness = 35;
      } else {
        // Marketing should be engaging and community-focused
        optimalEmpathy = 55;
        optimalFormality = 40;
        optimalConciseness = 45;
      }
      break;
    case 'account_issue':
      // Technical issues - role affects tone
      if (agentRole === 'support') {
        // Support should be clear and reassuring
        optimalEmpathy = 70;
        optimalFormality = 60;
        optimalConciseness = 50;
      } else if (agentRole === 'sales') {
        // Sales can mention benefits but should solve first
        optimalEmpathy = 65;
        optimalFormality = 55;
        optimalConciseness = 45;
      } else {
        // Marketing should re-engage but not be too promotional
        optimalEmpathy = 60;
        optimalFormality = 50;
        optimalConciseness = 50;
      }
      break;
  }

  // Calculate distance from optimal settings (0-100 scale)
  const empathyDiff = Math.abs(empathy - optimalEmpathy);
  const formalityDiff = Math.abs(formality - optimalFormality);
  const concisenessDiff = Math.abs(conciseness - optimalConciseness);

  // Weight the factors differently
  const empathyWeight = 0.4;  // Empathy is most important
  const formalityWeight = 0.3;
  const concisenessWeight = 0.3;

  // Calculate weighted average (inverted so closer to optimal = higher score)
  const score = 100 - (
    (empathyDiff * empathyWeight) +
    (formalityDiff * formalityWeight) +
    (concisenessDiff * concisenessWeight)
  );

  // Ensure score is between 1 and 5 (typical CSAT scale)
  return Math.max(1, Math.min(5, (score / 100) * 5));
}

export function getConfidenceLevel(settings: PersonaSettings): number {
  // Confidence is higher when settings are in "safe" ranges
  const { empathy, formality, conciseness } = settings;

  // Extreme values reduce confidence
  const empathyConfidence = 100 - Math.abs(empathy - 50);
  const formalityConfidence = 100 - Math.abs(formality - 50);
  const concisenessConfidence = 100 - Math.abs(conciseness - 50);

  const avgConfidence = (empathyConfidence + formalityConfidence + concisenessConfidence) / 3;

  // Map to 0-100 scale
  return Math.max(60, Math.min(95, avgConfidence));
}
