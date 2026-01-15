import React, { useState, useEffect, useRef, useCallback } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { FiSend, FiMaximize2, FiMinimize2 } from "react-icons/fi";
import { FaDatabase, FaFileAlt } from "react-icons/fa";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ChatPDF from "./Chatpdf";
import SQLToggle from "./SQLToggle";
import ChartRenderer from "./ChartRenderer"; // adjust path if needed
import { FiDownload } from "react-icons/fi";
import logoImage from "../assets/prowesstics-logo.png";
import { FiThumbsUp, FiThumbsDown, FiCopy, FiCheck } from "react-icons/fi";
import { Copy, Check } from 'lucide-react';

import FeedbackButtons from './FeedbackButtons';



// const API_BASE_URL = "https://conv.prowesstics.space";
// const API_BASE_URL = 'http://localhost:8000';
const API_BASE_URL =
  import.meta.env.VITE_API_URL


const formatDateForChat = (timestamp) => {
  const messageDate = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (messageDate.toDateString() === today.toDateString()) return "Today";
  if (messageDate.toDateString() === yesterday.toDateString()) return "Yesterday";
  return messageDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
};

const generateNextMonthQuestion = (question) => {
  const monthsFull = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december"
  ];

  const monthsShort = {
    jan: "january", feb: "february", mar: "march", apr: "april",
    may: "may", jun: "june", jul: "july", aug: "august",
    sep: "september", oct: "october", nov: "november", dec: "december"
  };

  const match = question.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|january|february|march|april|may|june|july|august|september|october|november|december)\b/i);

  if (match) {
    const normalized = monthsShort[match[0].toLowerCase()] || match[0].toLowerCase();
    const index = monthsFull.indexOf(normalized);
    if (index !== -1) {
      const nextMonth = monthsFull[(index + 1) % 12];
      return question.replace(new RegExp(match[0], 'i'), nextMonth.charAt(0).toUpperCase() + nextMonth.slice(1));
    }
  }
  return null;
};


// Session Auto-Refresh Hook
function useSessionAutoRefresh(sessionId, enabled = true) {
  const refreshIntervalRef = useRef(null);

  useEffect(() => {
    if (!enabled || !sessionId) {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
        refreshIntervalRef.current = null;
      }
      return;
    }

    const REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes

    console.log('🔄 Starting session auto-refresh', {
      sessionId,
      interval: REFRESH_INTERVAL / 1000 / 60 + ' minutes'
    });

    // Refresh immediately on mount
    refreshSession(sessionId);

    // Set up periodic refresh
    refreshIntervalRef.current = setInterval(() => {
      refreshSession(sessionId);
    }, REFRESH_INTERVAL);

    return () => {
      if (refreshIntervalRef.current) {
        console.log('⏹️ Stopping session auto-refresh');
        clearInterval(refreshIntervalRef.current);
        refreshIntervalRef.current = null;
      }
    };
  }, [sessionId, enabled]);
}

// Session Refresh Function
async function refreshSession(sessionId) {
  if (!sessionId) {
    console.warn('⚠️ Cannot refresh - no session ID');
    return false;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/refresh_session/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId })
    });

    const data = await response.json();

    if (response.ok) {
      console.log('✅ Session refreshed:', {
        sessionId: data.session_id,
        lastAccessed: data.last_accessed,
        expiresAt: data.expires_at
      });
      return true;
    } else {
      console.error('❌ Session refresh failed:', data.error);
      sessionStorage.removeItem('db_session_id');
      toast.error('Your session has expired. Please reconnect to the database.');
      return false;
    }
  } catch (error) {
    console.error('❌ Session refresh error:', error);
    return false;
  }
}

// Session Validation Function
async function checkSession(sessionId) {
  if (!sessionId) {
    return { valid: false, message: 'No session ID' };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/check_session/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId })
    });

    const data = await response.json();

    if (response.ok && data.valid) {
      console.log('✅ Session is valid:', {
        sessionId: data.session_id,
        tables: data.table_count,
        createdAt: data.created_at
      });
      return { valid: true, data };
    } else {
      console.warn('⚠️ Session is invalid:', data.message);
      return { valid: false, message: data.message };
    }
  } catch (error) {
    console.error('❌ Session check error:', error);
    return { valid: false, message: error.message };
  }
}


// Dataset columns for context-aware suggestions
const DATASET_COLUMNS = [
  'rto_risk_factor', 'ncb_%_previous_year', 'state_risk_score', 'retention_rate_pct',
  'total_od_premium_max', 'applicable_discount_with_ncb', 'policy_wise_purchase',
  'manufacturer_risk_rate', 'days_between_renewals', 'retention_streak',
  'total_od_premium_mean', 'total_od_premium', 'firstpolicyyear', 'lag_1_tp_premium',
  'total_od_premium_min', 'avg_premium_hist', 'lag_1_ncb', 'age', 'total_tp_premium_max',
  'total_tp_premium_mean', 'total_tp_premium', 'total_tp_premium_min', 'lag_1_premium',
  'previous_year_premium_ratio', 'total_premium_payable', 'total_revenue', 'gst',
  'fuel_type_risk_factor', 'lag_1_od_premium', 'customer_apv', 'segment_risk_score',
  'vehicle_idv', 'policy_tenure', 'number_of_claims', 'approved', 'claim_approval_rate',
  'customer_tenure', 'before_gst_add-on_gwp', 'od_tp_ratio', 'add_on_adoption',
  'clv', 'idv_premium_ratio', 'customer_apf', 'days_gap_prev_end_to_curr_start',
  'customerid', 'claim_happaned/not', 'cleaned_branch_name_2', 'cleaned_chassis_number',
  'cleaned_engine_number', 'cleaned_reg_no', 'cleaned_state2', 'cleaned_zone_2',
  'biztype', 'corrected_name', 'make_clean', 'model_clean', 'product_name',
  'policy_no', 'decline', 'tie_up', 'variant', 'policy_status',
  'policy_start_date_year', 'policy_end_date_year', 'policy_start_date_month',
  'policy_end_date_month', 'policy_start_date_day', 'policy_end_date_day',
  'predicted_status', 'churn_probability', 'clv_category', 'discount_category',
  'churn_category', 'customer_segment', 'not_renewed_reasons', 'main_reason',
  'primary_recommendation', 'additional_offers', 'retention_channel'
];

// Comprehensive suggestion templates organized by topic
const SUGGESTION_TEMPLATES = {
  churn: [
    // 'Show churn probability by customer segment',
    // 'What are the main reasons for not renewing?',
    // 'Show retention rate by state and zone',
    // 'Analyze churn patterns by policy tenure',
    // 'What is the relationship between claims and churn?',
    // 'Show retention streak analysis across segments'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  premium: [
    // 'Show average premium by vehicle make',
    // 'What is the premium trend over years?',
    // 'Compare OD vs TP premium distribution',
    // 'Analyze premium variations by customer segment',
    // 'Show IDV to premium ratio analysis',
    // 'What factors influence premium pricing most?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  claims: [
    // 'Show claim approval rate by state',
    // 'What is the relationship between claims and churn?',
    // 'Show claims distribution by vehicle age',
    // 'Analyze claim patterns by manufacturer',
    // 'Show claim frequency vs premium correlation',
    // 'What are the most common claim scenarios?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  customer: [
    // 'Show customer lifetime value by segment',
    // 'What are the characteristics of high-value customers?',
    // 'Show customer tenure distribution',
    // 'Analyze customer acquisition vs retention costs',
    // 'Show customer segment migration patterns',
    // 'What drives customer loyalty in insurance?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  vehicle: [
    // 'Show top 10 vehicle makes by policy count',
    // 'What is the average IDV by vehicle make?',
    // 'Show vehicle age vs premium relationship',
    // 'Analyze risk factors by manufacturer',
    // 'Show fuel type distribution and risk impact',
    // 'What are the most profitable vehicle segments?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  cars: [
    // 'Show top 10 vehicle makes by policy count',
    // 'What is the average IDV by vehicle make?',
    // 'Show vehicle age vs premium relationship',
    // 'Analyze risk factors by manufacturer',
    // 'Show fuel type distribution and risk impact',
    // 'What are the most profitable vehicle segments?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  regional: [
    // 'Show policy distribution by zone',
    // 'Which state has the highest risk score?',
    // 'Compare business performance across states',
    // 'Analyze regional premium variations',
    // 'Show state-wise retention patterns',
    // 'What are the regional growth opportunities?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  discount: [
    // 'Show NCB distribution across customers',
    // 'What is the average discount by customer category?',
    // 'Show relationship between NCB and retention',
    // 'Analyze discount effectiveness on renewals',
    // 'Show applicable discount trends over time',
    // 'What is the optimal discount strategy?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  risk: [
    // 'Show risk factors by manufacturer',
    // 'What are the key risk indicators?',
    // 'Show fuel type risk distribution',
    // 'Analyze RTO risk factor patterns',
    // 'Show segment risk score analysis',
    // 'What predicts high-risk customers?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  recommendations: [
    // 'Show primary recommendations by customer segment',
    // 'What retention strategies work best?',
    // 'Show additional offers effectiveness',
    // 'Analyze recommendation success rates',
    // 'Show channel effectiveness for retention',
    // 'What are the most successful retention tactics?'
    "What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  temporal: [
    // 'Compare policy trends between 2024 and 2025',
    // 'Show monthly policy distribution',
    // 'What is the renewal pattern by month?',
    // 'Analyze seasonal variations in business',
    // 'Show yearly growth trends',
    // 'What are the peak business periods?'
"What is the approval rate in dollar terms for each channel this year?",
"What is the first payment default rate in 2025 for all channels combined?",
"Which vertical has the most FPD's?",
"What is the distribution of FPD across vantage buckets?",
"What's the acutal $ charge-off amount occurred in July 2025?",
"What's the expected $ charge-off amount occurred in July 2025?",
  ],
  general: [

    "how is the trend looking for FSL apps over the last calendar year.",
  "from when do we see the drop in DTC apps ?",
  "What is total  app count for DTM during the last quarter",
  "how is the trend looking for FSL apps over the last calendar year.",
  "Is there any dip in app volume for FSL in Aug ?",
  "from when do we see the drop in DTC apps ?",
  "what the vantage distribution for FSL apps during last quarter",
  "What the vantage trend for DTM apps ?",
  "which vantage bucket has maximum volume for each channel?",
  "Is vantage quality increasing or decreasing this month for FSL apps ?",
  " which vetical has the least vantage?",
  "What is the average vantage by month for each channel",
  "what is the application volume by each vertical for the last 6 months?",
  "which verticals are showing declining  trend in app volume over the last 1 year?",
  " what is the distribution of vantage scores for Petland and Petretail for the last qtr?",
  "Which vertical and channel has highest \"suspected fraud\" status?",
    // 'What can you do?',
    // 'Tell me a fun fact about insurance',
    'How can you help with insurance analysis?',
    'What insights can you provide?',
    // 'Show me data overview',
    'What are the key business metrics?'
  ],
  conversational: [
    // 'What is your name?',
    // 'What is your purpose?',
    // // 'How do you work?',
    // 'What services do you provide?',
    // 'Can you help me with something?',
    // 'Do you have feelings?'
    "What’s the net $ charge-off (charge-off minus recovery) in July 2025?",
"What’s the YTD actual $ charge-off as of July 2025?",
"What’s the YTD expected $ charge-off as of July 2025?",
"How much of July 2025 charge-off came from loans within their first 6 MOB?",
"What’s the cumulative charge-off % for 2023 FSL loans compared to 2022 FSL loans by MOB?",
"What's the percentage of Echo portflio that was 30+ dpd as of last month?",
"How's Echo portlfio delinquency bucket trend looks like for the last 6 months?",
"Which vertial has the most delinquency loans as of July 2025? What was the delinquency rate?",
"What's the principal balance for each channel code as of July 2025?",
"What’s the MOB-level delinquency curve for 2023 FSL loans?",
"What proportion of the Echo portfolio principal balance is currently 30+ dpd?",
"How does principal balance trend by MOB for 2023 originations?",
  ],
  fun: [

  " what is  the volume of apps in each status which are not funded  and not expired?",
  "what is the trend for apps in \"other\" status? and which channel has most of these?",
  "what is the average annual income for applications by month for each channel",
  "Is there any corelation between income and vantage for FSL apps?",
  "What is the income trend for DTM applications for 2024-2025 ?",
  " what is the average income for applications in \"approved\" status?",
  "what is approval rate of FSL apps for Aug 2025. How is trend for the last qtr?",
  "Which vertical has the higest approval rate last year?",
  "What is approval rate for petland this month as compared to last month?",
  "give me top 5 merchants with the min and max approval rates for Debt settlement Program?",
  " what is vantage distirbution for approved apps for 2025?",
  "What is the approval rate for each vantage bucket for FSL in 2025?",
  "What is the average vantage for approved apps for DTM ?",
  "What is the trend of vantage score for each channel for the last qtr?",
  "Give me top 5 merchants with higher approval rate in FSL",
  "What is the total approved volume by channel last qtr?",
  "What is the total approved amount for FSL this month?",
  "What is the trend of approved amount for each channel in the last 6 months?",
  "What is the funding rate for FSL apps this month?",
  "What is the average Vantage for Funded Apps last qtr for each channel?",
  "Which vertical has the highest funded rate for each month in the last calendar year?",
  "What is the total  amount of loan funded for FSL apps this year?",
  "What is the funding rate for each risk band this year for FSL ?",
  "Which merchants have highest funding rate for FSL. Give me top5 merchants",
  "Which term has the highest amount funded for DTM?",
  "How is the trend for total amount funded for each term?",
  " What is the loan amount weighted term for each channel during the last six months",
  "What is the total amount funded by APR'for FSL?",
  "what is the purchase weights apr by month?",
  "what is the purchase weights interest rate by month",
  "What is the average revenue yield for each channel ?",
  "What the revenue yield for each vantage bucket in FSL ?",
  "which vertical has the highest revenue yield?",
  "What is the average origination fee for DTM",
  "What is the average merchant discount for last 6 months for each channel?",
  "what is total requested amount for DTM this month?",
  "What is the trend of requested amount for last qtr for FSL ?",
  "What is the total requested amount for Petland vs Petretail for 2025?",
    // 'Want to hear another fun fact?',
    // 'Show me something surprising in the data',
    // 'What else can you do?',
    // 'Tell me an interesting insight',
    'What would you recommend exploring?',
    // 'Show me the most unusual data pattern'
  ]
};

// Enhanced function to generate dynamic suggestions based on conversation context and dataset
const generateDynamicSuggestions = (messages, activeSource, connectedDbDetails, forceRefresh = false) => {
  const suggestions = [];
  let usedSuggestions = new Set();

  // Get conversation history to avoid repeating suggestions
  if (!forceRefresh && messages && messages.length > 0) {
    messages.forEach(msg => {
      if (msg.role === 'user') {
        usedSuggestions.add(msg.content.toLowerCase().trim());
      }
    });
  }

  const recentMessages = messages.slice(-4);
  const lastUserMessage = recentMessages.filter(m => m.role === 'user').pop();
  const lastAssistantMessage = recentMessages.filter(m => m.role === 'assistant').pop();

  if (!lastUserMessage) {
    // Return default suggestions if no user message
    return SUGGESTION_TEMPLATES.general.slice(0, 6).map(text => ({
      text,
      type: 'general'
    }));
  }

  const userQuestion = lastUserMessage.content.toLowerCase();

  // Month-based suggestions (always include if applicable)
  const nextMonthQuestion = generateNextMonthQuestion(lastUserMessage.content);
  if (nextMonthQuestion && !usedSuggestions.has(nextMonthQuestion.toLowerCase())) {
    suggestions.push({
      text: nextMonthQuestion,
      type: 'month-follow-up'
    });
  }

  // Determine primary topic and get 6 suggestions
  let primaryTopic = null;
  let topicSuggestions = [];

  // Topic detection with priority
  if (userQuestion.includes('churn') || userQuestion.includes('renewal') || userQuestion.includes('retention')) {
    primaryTopic = 'churn';
    topicSuggestions = SUGGESTION_TEMPLATES.churn;
  } else if (userQuestion.includes('premium') || userQuestion.includes('revenue') || userQuestion.includes('idv')) {
    primaryTopic = 'premium';
    topicSuggestions = SUGGESTION_TEMPLATES.premium;
  } else if (userQuestion.includes('claim') || userQuestion.includes('claims') || userQuestion.includes('approval')) {
    primaryTopic = 'claims';
    topicSuggestions = SUGGESTION_TEMPLATES.claims;
  } else if (userQuestion.includes('customer') || userQuestion.includes('segment') || userQuestion.includes('clv')) {
    primaryTopic = 'customer';
    topicSuggestions = SUGGESTION_TEMPLATES.customer;
  } else if (userQuestion.includes('vehicle') || userQuestion.includes('make') || userQuestion.includes('model') || userQuestion.includes('manufacturer')) {
    primaryTopic = 'vehicle';
    topicSuggestions = SUGGESTION_TEMPLATES.vehicle;
  } else if (userQuestion.includes('state') || userQuestion.includes('zone') || userQuestion.includes('region') || userQuestion.includes('rto')) {
    primaryTopic = 'regional';
    topicSuggestions = SUGGESTION_TEMPLATES.regional;
  } else if (userQuestion.includes('discount') || userQuestion.includes('ncb')) {
    primaryTopic = 'discount';
    topicSuggestions = SUGGESTION_TEMPLATES.discount;
  } else if (userQuestion.includes('risk') || userQuestion.includes('score') || userQuestion.includes('factor')) {
    primaryTopic = 'risk';
    topicSuggestions = SUGGESTION_TEMPLATES.risk;
  } else if (userQuestion.includes('recommendation') || userQuestion.includes('strategy') || userQuestion.includes('retention')) {
    primaryTopic = 'recommendations';
    topicSuggestions = SUGGESTION_TEMPLATES.recommendations;
  } else if (userQuestion.includes('year') || userQuestion.includes('2024') || userQuestion.includes('2025') || userQuestion.includes('month')) {
    primaryTopic = 'temporal';
    topicSuggestions = SUGGESTION_TEMPLATES.temporal;
  } else if (["hi", "hello", "hey", "how are you"].some(greet => userQuestion.includes(greet))) {
    primaryTopic = 'conversational';
    topicSuggestions = SUGGESTION_TEMPLATES.conversational;
  } else if (["wow", "awesome", "cool", "amazing", "great", "nice", "interesting", "hahaha"].some(word => userQuestion.includes(word))) {
    primaryTopic = 'fun';
    topicSuggestions = SUGGESTION_TEMPLATES.fun;
  } else {
    primaryTopic = 'general';
    topicSuggestions = SUGGESTION_TEMPLATES.general;
  }

  // Add topic-specific suggestions (filtering out already used ones)
  const availableTopicSuggestions = topicSuggestions.filter(text => 
    !usedSuggestions.has(text.toLowerCase())
  );

  availableTopicSuggestions.forEach(text => {
    if (suggestions.length < 6) {
      suggestions.push({
        text,
        type: primaryTopic
      });
    }
  });

  // If we don't have enough suggestions, add from related topics
  if (suggestions.length < 6) {
    const relatedTopics = getRelatedTopics(primaryTopic);
    
    relatedTopics.forEach(topic => {
      if (suggestions.length < 6) {
        const relatedSuggestions = SUGGESTION_TEMPLATES[topic] || [];
        relatedSuggestions.forEach(text => {
          if (suggestions.length < 6 && !usedSuggestions.has(text.toLowerCase())) {
            suggestions.push({
              text,
              type: topic
            });
          }
        });
      }
    });
  }

  // Database-specific suggestions
  if (activeSource === 'database') {
    if (userQuestion.includes('count') || userQuestion.includes('how many')) {
      suggestions.push(
        { text: 'Show breakdown by policy status', type: 'breakdown' },
        { text: 'What is the average across different segments?', type: 'analytics' }
      );
    }
  }

  // File-specific suggestions
  if (activeSource === 'file') {
    if (userQuestion.includes('total') || userQuestion.includes('sum')) {
      suggestions.push(
        { text: 'Show detailed breakdown by category', type: 'breakdown' },
        { text: 'Create a visualization of this data', type: 'visualization' }
      );
    }
  }

  // Chart suggestions if data is available
  if (lastAssistantMessage && lastAssistantMessage.rows && lastAssistantMessage.rows.length > 0) {
    if (suggestions.length < 6) {
      suggestions.push(
        { text: 'Create a chart visualization of this data', type: 'chart' },
        { text: 'Show correlation analysis', type: 'correlation' }
      );
    }
  }

//   // Ensure we have exactly 6 suggestions
//   const finalSuggestions = suggestions.slice(0, 6);
  
//   // If still not enough, fill with general suggestions
//   while (finalSuggestions.length < 6) {
//     const remainingGeneral = SUGGESTION_TEMPLATES.general.filter(text => 
//       !finalSuggestions.some(s => s.text === text) && !usedSuggestions.has(text.toLowerCase())
//     );
    
//     if (remainingGeneral.length > 0) {
//       finalSuggestions.push({
//         text: remainingGeneral[0],
//         type: 'general'
//       });
//     } else {
//       break;
//     }
//   }

//   return finalSuggestions;
// };



// ✅ Keep max 4 suggestions
const finalSuggestions = suggestions.slice(0, 3);

// If still less than 3, fill up to 4 with general ones
while (finalSuggestions.length < 4) {
  const remainingGeneral = SUGGESTION_TEMPLATES.general.filter(text =>
    !finalSuggestions.some(s => s.text === text) && !usedSuggestions.has(text.toLowerCase())
  );

  if (remainingGeneral.length > 0) {
    finalSuggestions.push({
      text: remainingGeneral[0],
      type: 'general'
    });
  } else {
    break;
  }
}

return finalSuggestions;
};


// Helper function to get related topics
const getRelatedTopics = (primaryTopic) => {
  const topicRelations = {
    churn: ['customer', 'recommendations', 'premium'],
    premium: ['customer', 'vehicle', 'regional'],
    claims: ['risk', 'vehicle', 'customer'],
    customer: ['churn', 'premium', 'recommendations'],
    vehicle: ['premium', 'risk', 'claims'],
    regional: ['premium', 'risk', 'customer'],
    discount: ['customer', 'premium', 'churn'],
    risk: ['vehicle', 'claims', 'regional'],
    recommendations: ['customer', 'churn', 'premium'],
    temporal: ['premium', 'customer', 'churn'],
    general: ['customer', 'premium', 'churn'],
    conversational: ['general', 'fun'],
    fun: ['general', 'conversational']
  };

  return topicRelations[primaryTopic] || ['general'];
};

// Function to refresh suggestions (call this after user clicks a suggestion)
const refreshSuggestions = (messages, activeSource, connectedDbDetails) => {
  return generateDynamicSuggestions(messages, activeSource, connectedDbDetails, true);
};

// Export functions
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateDynamicSuggestions,
    refreshSuggestions,
    generateNextMonthQuestion,
    SUGGESTION_TEMPLATES,
    DATASET_COLUMNS
  };
}


const readNdjson = async (response, onEvent) => {
  if (!response.body) throw new Error('No response body to stream');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let nl;
    while ((nl = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      try { onEvent(JSON.parse(line)); } catch { /* ignore bad lines */ }
    }
  }
  if (buffer.trim()) {
    try { onEvent(JSON.parse(buffer)); } catch {}
  }
};


const components = {
  table: ({ children }) => (
    <div className="overflow-x-auto my-2 rounded-lg shadow-sm border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-gray-50">{children}</thead>,
  th: ({ children }) => (
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
      {children}
    </th>
  ),
  tbody: ({ children }) => <tbody className="bg-white divide-y divide-gray-200">{children}</tbody>,
  tr: ({ children }) => <tr className="hover:bg-gray-50">{children}</tr>,
  td: ({ children }) => <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{children}</td>,
};


function renderChart(config) {
  try {
    return (
      <HighchartsReact
        highcharts={Highcharts}
        options={config}
      />
    );
  } catch (e) {
    console.error("❌ Chart rendering failed:", e);
    return <p style={{ color: 'red' }}>Chart rendering failed.</p>;
  }
}

const ChatPage = ({
  activeConversationId,
  conversationsData,
  setConversationsData,
  activeSource,
  connectedDbDetails,
  uploadedFilename
}) => {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [expandedTableContent, setExpandedTableContent] = useState(null);
  const [expandedTables, setExpandedTables] = useState({});
  const [suggestions, setSuggestions] = useState([]);
  const messagesEndRef = useRef(null);
  const sessionIdRef = useRef(null);
  const [loopingSuggestionIndex, setLoopingSuggestionIndex] = useState(0);
  const [loopingSuggestionsActive, setLoopingSuggestionsActive] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [chartData, setChartData] = useState(null);
  const chartRef = useRef(null);
  const [activeTabs, setActiveTabs] = useState({});
 // Add these new states at the top of your ChatPage component (with other useState declarations)
  const [pendingSqlConfirmation, setPendingSqlConfirmation] = useState(null);
  const [showSqlModal, setShowSqlModal] = useState(false);   // flag for confirmed execution
  
const [showYearConversionModal, setShowYearConversionModal] = React.useState(false);
const [pendingYearConversion, setPendingYearConversion] = React.useState(null);
const [copiedSql, setCopiedSql] = useState(false)

   // Refs

  // ✅ CRITICAL: Enable auto-refresh for database connections
  useSessionAutoRefresh(
    sessionIdRef.current,
    activeSource === 'database' && !!sessionIdRef.current
  );

  // ✅ Initialize session on mount
  useEffect(() => {
    const storedSession = sessionStorage.getItem("db_session_id");
    if (storedSession) {
      console.log("🔄 Found existing session, validating...");
      
      checkSession(storedSession).then(result => {
        if (result.valid) {
          sessionIdRef.current = storedSession;
          console.log("✅ Existing session is valid");
        } else {
          console.warn("⚠️ Existing session is invalid, clearing...");
          sessionStorage.removeItem("db_session_id");
          sessionIdRef.current = null;
        }
      });
    }
  }, []);

  // ✅ Update sessionIdRef when connectedDbDetails changes
  useEffect(() => {
    if (connectedDbDetails?.session_id) {
      sessionIdRef.current = connectedDbDetails.session_id;
      console.log("🔄 Updated sessionIdRef from connectedDbDetails:", connectedDbDetails.session_id);
    }
  }, [connectedDbDetails]);



  useEffect(() => {
    if (!sessionIdRef.current) {
      const existing = sessionStorage.getItem("session_id");
      if (existing) sessionIdRef.current = existing;
      else {
        const newId = crypto.randomUUID();
        sessionStorage.setItem("session_id", newId);
        sessionIdRef.current = newId;
      }
    }
  }, []);



  const safeMarkdown = (val) => {
  if (Array.isArray(val)) return val.join("\n\n");
  if (val == null) return "";
  return String(val);
};


  useEffect(() => {
  if (!suggestions || suggestions.length === 0) {
    setLoopingSuggestionsActive(true);
    const interval = setInterval(() => {
      setLoopingSuggestionIndex((prev) => (prev + 1) % SUGGESTION_TEMPLATES.general.length);
    }, 4000);
    return () => clearInterval(interval);
  } else {
    setLoopingSuggestionsActive(false);
  }
}, [suggestions]);

const currentPlaceholder = !inputFocused && !input
  ? SUGGESTION_TEMPLATES.general[loopingSuggestionIndex]
  : '';


  const activeConversation = conversationsData.find(conv => conv.id === activeConversationId);
  const messages = activeConversation ? activeConversation.messages : [];

  useEffect(() => {
    if (messagesEndRef.current) messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, expandedTableContent]);

// // 🔧 FRONTEND FIX: Updated downloadCSV function
// const downloadCSV = async (sessionId, questionText) => {
//   try {
//     console.log("🔽 Starting CSV download...");
//     console.log("📋 Session ID:", sessionId);
//     console.log("📋 Question:", questionText);

//     // 🔧 FIX 1: Ensure we use the correct session ID
//     const actualSessionId = sessionId || sessionIdRef.current;
    
//     if (!actualSessionId) {
//       alert("Session ID not found. Please refresh and try again.");
//       return;
//     }

//     // 🔧 FIX 2: URL encode the question properly
//     const encodedQuestion = encodeURIComponent(questionText);
//     const url = `${API_BASE_URL}/api/ask_question/?export=true&session_id=${actualSessionId}&question=${encodedQuestion}`;
    
//     console.log("🌐 Request URL:", url);

//     // 🔧 FIX 3: Use fetch with proper error handling
//     const response = await fetch(url, {
//       method: 'GET',
//       headers: {
//         'Accept': 'text/csv',
//         'Content-Type': 'application/json',
//       },
//     });

//     console.log("📡 Response status:", response.status);
//     console.log("📡 Response headers:", Object.fromEntries(response.headers));

//     if (!response.ok) {
//       // Try to parse error message
//       const contentType = response.headers.get('content-type');
//       if (contentType && contentType.includes('application/json')) {
//         const errorData = await response.json();
//         console.error("❌ Server error:", errorData);
//         alert(`Download failed: ${errorData.error || 'Unknown error'}`);
//       } else {
//         const errorText = await response.text();
//         console.error("❌ Server error:", errorText);
//         alert(`Download failed: ${errorText}`);
//       }
//       return;
//     }

//     // 🔧 FIX 4: Create blob and download
//     const blob = await response.blob();
//     console.log("📁 Blob created, size:", blob.size);

//     if (blob.size === 0) {
//       alert("No data available for download.");
//       return;
//     }

//     // 🔧 FIX 5: Generate filename with timestamp
//     const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '');
//     const filename = `export_${timestamp}.csv`;

//     // Create download link
//     const downloadUrl = window.URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = downloadUrl;
//     link.download = filename;
    
//     // Trigger download
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
    
//     // Cleanup
//     window.URL.revokeObjectURL(downloadUrl);
    
//     console.log("✅ CSV download completed:", filename);
    
//   } catch (error) {
//     console.error("💥 Download error:", error);
//     alert(`Download failed: ${error.message}`);
//   }
// };

// 🔧 COMPLETE FIX: CSV Download with proper session handling

const downloadCSV = async (sessionId, questionText, sqlQuery = null, rows = null) => {
  try {
    console.log("🔽 Starting CSV download...");
    console.log("📋 Session ID:", sessionId);
    console.log("📋 Question:", questionText);
    console.log("📋 Has SQL:", !!sqlQuery);
    console.log("📋 Has Rows:", !!rows);

    // 🔧 FIX 1: Validate session ID
    const actualSessionId = sessionId || sessionIdRef.current;
    
    if (!actualSessionId) {
      alert("❌ Session ID not found. Please run the query first via chat.");
      console.error("No session ID available");
      return;
    }

    // 🔧 FIX 2: If we already have the data (rows), download directly
    if (rows && rows.length > 0) {
      console.log("✅ Using cached data for CSV export");
      downloadCSVFromData(rows, questionText);
      return;
    }

    // 🔧 FIX 3: Otherwise, make API request
    console.log("🌐 Fetching data from backend...");
    
    const payload = {
      question: questionText,
      session_id: actualSessionId,
      export: true
    };

    // Add SQL if available
    if (sqlQuery) {
      payload.sql = sqlQuery;
    }

    console.log("📤 Request payload:", payload);

    const response = await fetch(`${API_BASE_URL}/api/ask_question/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/csv, application/json',
      },
      body: JSON.stringify(payload)
    });

    console.log("📡 Response status:", response.status);
    console.log("📡 Content-Type:", response.headers.get('content-type'));

    if (!response.ok) {
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        const errorData = await response.json();
        console.error("❌ Backend error:", errorData);
        alert(`Download failed: ${errorData.error || errorData.message || 'Unknown error'}`);
      } else {
        const errorText = await response.text();
        console.error("❌ Backend error text:", errorText);
        alert(`Download failed: ${response.status} - ${errorText.slice(0, 200)}`);
      }
      return;
    }

    // Check if response is CSV or JSON
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('text/csv')) {
      // Direct CSV download
      const blob = await response.blob();
      console.log("📁 CSV Blob size:", blob.size);
      
      if (blob.size === 0) {
        alert("❌ No data returned from server.");
        return;
      }
      
      downloadBlob(blob, questionText);
      
    } else if (contentType && contentType.includes('application/json')) {
      // JSON response with data
      const data = await response.json();
      console.log("📊 JSON response:", data);
      
      if (data.rows && data.rows.length > 0) {
        downloadCSVFromData(data.rows, questionText);
      } else {
        alert("❌ No data rows returned from query.");
      }
    } else {
      console.error("❌ Unexpected content type:", contentType);
      alert("Unexpected response format from server.");
    }

  } catch (error) {
    console.error("💥 Download error:", error);
    alert(`Download failed: ${error.message}`);
  }
};

// Helper: Download CSV from array of objects
const downloadCSVFromData = (rows, questionText) => {
  try {
    console.log("📝 Converting", rows.length, "rows to CSV");
    
    if (!rows || rows.length === 0) {
      alert("No data to download.");
      return;
    }

    // Extract headers from first row
    const headers = Object.keys(rows[0]);
    
    // Build CSV content
    let csvContent = headers.join(',') + '\n';
    
    rows.forEach(row => {
      const values = headers.map(header => {
        let value = row[header];
        
        // Handle null/undefined
        if (value === null || value === undefined) {
          return '';
        }
        
        // Convert to string
        value = String(value);
        
        // Escape quotes and wrap in quotes if contains comma, newline, or quote
        if (value.includes(',') || value.includes('\n') || value.includes('"')) {
          value = '"' + value.replace(/"/g, '""') + '"';
        }
        
        return value;
      });
      
      csvContent += values.join(',') + '\n';
    });

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    downloadBlob(blob, questionText);
    
  } catch (error) {
    console.error("💥 CSV conversion error:", error);
    alert(`Failed to convert data to CSV: ${error.message}`);
  }
};

// Helper: Download blob as file
const downloadBlob = (blob, questionText) => {
  try {
    // Generate filename
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '');
    const safeQuestion = questionText
      .slice(0, 30)
      .replace(/[^a-zA-Z0-9]/g, '_')
      .toLowerCase();
    const filename = `export_${safeQuestion}_${timestamp}.csv`;

    // Create download link
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    link.style.display = 'none';
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    }, 100);
    
    console.log("✅ CSV downloaded:", filename);
    
  } catch (error) {
    console.error("💥 Download trigger error:", error);
    alert(`Failed to trigger download: ${error.message}`);
  }
};

function patchAssistantMsg(conversations, convId, msgId, updates) {
  return conversations.map(conv => {
    if (conv.id !== convId) return conv;
    const messages = conv.messages.map(m => {
      if (m._mid !== msgId) return m;
      const next = { ...m, ...updates };
      if (updates && typeof updates === 'object' && updates.narrative) {
        next.narrative = { ...(m.narrative || {}), ...updates.narrative };
      }
      return next;
    });
    return { ...conv, messages };
  });
}

// const patchAssistantMsg = (conversations, activeId, msgId, patch) =>
//   conversations.map(c =>
//     c.id !== activeId ? c : ({
//       ...c,
//       messages: c.messages.map(m => m._mid === msgId ? { ...m, ...patch } : m)
//     })
//   );
// function patchAssistantMsg(conversations, convId, msgId, updates) {
//   return conversations.map(conv => {
//     if (conv.id !== convId) return conv;
//     const messages = conv.messages.map(m => {
//       if (m._mid !== msgId) return m;
//       const next = { ...m, ...updates };
//       if (updates && typeof updates === 'object' && updates.narrative) {
//         next.narrative = { ...(m.narrative || {}), ...updates.narrative };
//       }
//       return next;
//     });
//     return { ...conv, messages };
//   });
// }

//  const patchAssistantMsg = (conversations, convId, msgId, updates) => {
//     return conversations.map(conv => {
//       if (conv.id !== convId) return conv;
//       return {
//         ...conv,
//         messages: conv.messages.map(msg =>
//           msg._mid === msgId ? { ...msg, ...updates } : msg
//         )
//       };
//     });
//   };



// --- helpers (add once) ---
const UPPER_WORDS = new Set(['idv','od','tp','ncb','clv','rto','gst']);

// const formatHeader = (key) => {
//   if (!key) return '';
//   const spaced = String(key)
//     .replace(/[_\-]+/g, ' ')            // snake/kebab -> spaces
//     .replace(/([a-z])([A-Z])/g, '$1 $2')// split camelCase
//     .trim();

//   return spaced
//     .split(/\s+/)
//     .map(w => {
//       const lw = w.toLowerCase();
//       return UPPER_WORDS.has(lw) ? lw.toUpperCase() : lw.charAt(0).toUpperCase() + lw.slice(1);
//     })
//     .join(' ');
// };

const formatHeader = (key) => {
  if (!key) return '';

  // Detect currency columns
  const keyLower = key.toLowerCase();
  const isCurrencyColumn = keyLower.includes('amount') ||
                           keyLower.includes('price') ||
                           keyLower.includes('premium') ||
                           keyLower.includes('income') ||
                           keyLower.includes('revenue') ||
                           keyLower.includes('salary') ||
                           keyLower.includes('value') ||
                           keyLower.includes('payment') ||
                           keyLower.includes('fee') ||
                           keyLower.includes('cost');

  // Format the key nicely: snake_case, camelCase → spaced + capitalized
  const spaced = String(key)
    .replace(/[_\-]+/g, ' ')            // snake/kebab -> spaces
    .replace(/([a-z])([A-Z])/g, '$1 $2')// camelCase split
    .trim();

  const formatted = spaced
    .split(/\s+/)
    .map(w => {
      const lw = w.toLowerCase();
      return UPPER_WORDS.has(lw) ? lw.toUpperCase() : lw.charAt(0).toUpperCase() + lw.slice(1);
    })
    .join(' ');

  // Add $ at the end for currency columns
  return isCurrencyColumn ? `${formatted} $` : formatted;
};


// 2-decimal formatter (keeps %; accepts numbers & numeric strings)
// const formatCell = (val) => {
//   if (val === null || val === undefined) return "";
//   const s = String(val).trim();
//   const looksNumeric = /^[-+]?(\d{1,3}(,\d{3})*|\d+)(\.\d+)?%?$/.test(s);
//   if (typeof val === "number" || looksNumeric) {
//     const isPercent = s.endsWith("%");
//     const num = typeof val === "number"
//       ? val
//       : Number(s.replace(/,/g, "").replace(/%$/, ""));
//     if (Number.isFinite(num)) {
//       const out = num.toLocaleString(undefined, {
//         minimumFractionDigits: 2,
//         maximumFractionDigits: 2,
//       });
//       return isPercent ? `${out}%` : out;
//     }
//   }
//   return s;
// };

// 0-decimal formatter (keeps %, rounds to nearest integer)
// const formatCell = (val) => {
//   if (val === null || val === undefined) return "";
//   const s = String(val).trim();

//   // looks like a number (optionally with commas and/or a % at the end)
//   const looksNumeric = /^[-+]?(\d{1,3}(,\d{3})*|\d+)(\.\d+)?%?$/.test(s);

//   if (typeof val === "number" || looksNumeric) {
//     const isPercent = s.endsWith("%");
//     const num = typeof val === "number"
//       ? val
//       : Number(s.replace(/,/g, "").replace(/%$/, ""));

//     if (Number.isFinite(num)) {
//       const rounded = Math.round(num); // ← round to integer
//       const out = rounded.toLocaleString(undefined, {
//         minimumFractionDigits: 0,
//         maximumFractionDigits: 0,
//       });
//       return isPercent ? `${out}%` : out;
//     }
//   }
//   return s;
// };


// comment on 6.11.25 for change dollar to rupee

// const formatCell = (val, columnName = "") => {
//   if (val === null || val === undefined) return "";
//   const s = String(val).trim();
//   const col = columnName.toLowerCase();

//   // --- AUTO-DETECTION RULES ---
//   // Skip formatting for column names containing "id" or "no"
//   if (/\b(id|no)\b/.test(col)) {
//     return s;
//   }

//   // Skip formatting for column names containing "year"
//   if (col.includes("year")) {
//     return s;
//   }

//   // Skip formatting if value looks like a 4-digit year (1900–2100)
//   if (/^\d{4}$/.test(s) && +s >= 1900 && +s <= 2100) {
//     return s;
//   }

//   // Skip formatting if numeric and ≤ 99999 (likely identifiers, not amounts)
//   if (!isNaN(+s) && Number.isInteger(+s) && +s <= 99999 && /\d{5,}/.test(s)) {
//     return s;
//   }

//   // --- APPLY FORMATTING OTHERWISE ---
//   const looksNumeric = /^[-+]?(\d{1,3}(,\d{3})*|\d+)(\.\d+)?%?$/.test(s);

//   if (typeof val === "number" || looksNumeric) {
//     const isPercent = s.endsWith("%");
//     const num = typeof val === "number"
//       ? val
//       : Number(s.replace(/,/g, "").replace(/%$/, ""));

//     if (Number.isFinite(num)) {
//       const rounded = Math.round(num);
//       return isPercent
//         ? `${rounded.toLocaleString()}%`
//         : rounded.toLocaleString();
//     }
//   }

//   return s;
// };

// ============================================================================
// FORMATTING HELPER FUNCTIONS - Production Ready
// ============================================================================
// ============================================================================
// FORMATTING HELPER FUNCTIONS - Production Ready
// ============================================================================

// --------------------
// Format numeric values (commas, rounding)
// --------------------
const formatNumericValue = (value) => {
  if (value === null || value === undefined || value === '') return '-';

  const numValue = typeof value === 'number' ? value : parseFloat(String(value).trim());
  if (isNaN(numValue)) return value;

  const rounded = Math.round(numValue);
  return rounded.toLocaleString('en-IN');
};

// --------------------
// Format currency values (always $)
// --------------------
const formatCurrencyValue = (value) => {
  if (value === null || value === undefined || value === '') return '-';

  const numValue = typeof value === 'number'
    ? value
    : parseFloat(String(value).replace(/,/g, '').trim());

  if (isNaN(numValue)) return String(value);

  return `$${Math.round(numValue).toLocaleString('en-IN')}`;
};

// --------------------
// Format table cells
// --------------------
const formatCell = (value, columnName = '') => {
  if (value === null || value === undefined || value === '') return '-';

  const strValue = String(value).trim();
  const colNameLower = columnName.toLowerCase();

  // Currency columns – just show numeric without $
  const isCurrencyColumn = colNameLower.includes('amount') ||
                           colNameLower.includes('price') ||
                           colNameLower.includes('premium') ||
                           colNameLower.includes('income') ||
                           colNameLower.includes('revenue') ||
                           colNameLower.includes('salary') ||
                           colNameLower.includes('value') ||
                           colNameLower.includes('payment') ||
                           colNameLower.includes('fee') ||
                           colNameLower.includes('cost');

  if (isCurrencyColumn) {
    return formatNumericValue(value); // numeric only, no $
  }

  // Skip small integers (IDs) <= 99999
  if (!isCurrencyColumn && !isNaN(+strValue) && Number.isInteger(+strValue) && +strValue <= 99999) {
    return strValue;
  }

  // Skip IDs/codes
  if (/\b(id|no|code|number)\b/.test(colNameLower)) return strValue;

  // Skip year columns
  if (colNameLower.includes('year')) return strValue;
  if (/^\d{4}$/.test(strValue) && +strValue >= 1900 && +strValue <= 2100) return strValue;

  // Percentage formatting
  if (strValue.includes('%')) {
    const numValue = parseFloat(strValue.replace('%', ''));
    if (!isNaN(numValue)) return `${Math.round(numValue).toLocaleString('en-IN')}%`;
    return strValue;
  }

  // Numeric formatting for other numbers
  const numValue = typeof value === 'number'
    ? value
    : parseFloat(strValue.replace(/,/g, ''));
  if (!isNaN(numValue) && Number.isFinite(numValue)) return formatNumericValue(numValue);

  return strValue;
};


// --------------------
// Format insights / trend text
// Only add $ to actual currency numbers
// --------------------
const formatTextContent = (text, currencyNumbers = []) => {
  if (!text) return text;

  let formatted = String(text);

  // Replace only numbers that match actual currency values
  currencyNumbers.forEach((num) => {
    const regex = new RegExp(`\\b${num}\\b`, 'g'); // match exact number
    formatted = formatted.replace(regex, `$${formatNumericValue(num)}`);
  });

  // Format large numbers with commas (not currency)
  formatted = formatted.replace(/\b(\d{5,})\b/g, (match) => {
    const num = parseFloat(match.replace(/,/g, ''));
    if (!isNaN(num)) return num.toLocaleString('en-IN');
    return match;
  });

  // Round percentages
  formatted = formatted.replace(/(\d+\.?\d*)\s*%/g, (match, number) => {
    const num = parseFloat(number);
    if (!isNaN(num)) return `${Math.round(num).toLocaleString('en-IN')}%`;
    return match;
  });

  return formatted;
};





  
  // Update suggestions when messages change comment on 6.11.25 
  // useEffect(() => {
  //   if (messages.length > 0 && !messages[messages.length - 1]?.initial) {
  //     const newSuggestions = generateDynamicSuggestions(messages, activeSource, connectedDbDetails);
  //     setSuggestions(newSuggestions);
  //   } else {
  //     setSuggestions([]);
  //   }
  // }, [messages, activeSource, connectedDbDetails]);

  // const handleSuggestionClick = (suggestionText) => {
  //   setInput(suggestionText);
  // };

  useEffect(() => {
  if (messages.length > 0 && !messages[messages.length - 1]?.initial) {
    const newSuggestions = generateDynamicSuggestions(messages, activeSource, connectedDbDetails);
    setSuggestions(newSuggestions);
  } else {
    setSuggestions([]);
  }
}, [messages, activeSource, connectedDbDetails]);

const handleSuggestionClick = (suggestionText) => {
  setInput(suggestionText);
};


// with static userid

// ''''sessiondb

//   const handleSend = useCallback(async () => {
//   if (!input.trim()) return;

//   const userMessage = { role: "user", content: input, timestamp: Date.now() };
//   setInput("");
//   setIsLoading(true);
//   setSuggestions([]);

//   // 1) add USER message
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), userMessage] }
//         : conv
//     )
//   );

//   // 2) decide endpoint + payload (your same logic)
//   let payload = { question: userMessage.content, session_id: sessionIdRef.current };
//   let endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//   let useStream = false;

//   if (activeSource === 'file' && uploadedFilename) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;   // << use streaming backend
//       useStream = true;
//       payload = { question: userMessage.content, session_id: uploadedFilename.split("_")[0] };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = { question: userMessage.content, session_id: uploadedFilename.split("_")[0] };
//     }
//   } else if (activeSource === 'pdf') {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: sessionIdRef.current };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask/`;
//       useStream = false;
//       payload = { query: userMessage.content, session_id: sessionIdRef.current };
//     }
//   } else if (activeSource === 'database' && connectedDbDetails) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         question: input,
//         db_schema: connectedDbDetails.database
//       })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;  // << stream
//       useStream = true;
//       payload = {
//         question: userMessage.content,
//         session_id: connectedDbDetails.session_id,
//         user_id: "test_user_001",
//         db_credentials: {
//           host: connectedDbDetails.host,
//           port: connectedDbDetails.port,
//           database: connectedDbDetails.database,
//           user: connectedDbDetails.user,
//           password: connectedDbDetails.password
//         }
//       };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = { question: userMessage.content, session_id: sessionIdRef.current };
//     }
//   }

//   // 3) pre-append a SKELETON assistant message; keep a client id to patch it
//   const assistantId = crypto.randomUUID();
//   const skeleton = {
//     _mid: assistantId,
//     role: "assistant",
//     content: "Thinking…",
//     timestamp: Date.now(),
//     rows: [],
//     summary: "",
//     recommendation: "",
//     chart_config: null,
//     session_id: sessionIdRef.current,
//     question: userMessage.content,
//     answer: "",
//     feedbackSubmitted: false
//   };
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), skeleton] }
//         : conv
//     )
//   );

//   try {
//     if (useStream) {
//       // 4A) STREAMING path
//       const resp = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Accept": "application/x-ndjson"
//         },
//         body: JSON.stringify(payload)
//       });
//       if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

//       await readNdjson(resp, (evt) => {
//         switch (evt.event) {

//           case "rag_debug":
//             console.log("🔎 [RAG DEBUG] Matches:", evt.matches);
//             break;

//           case "phase":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: evt.message || "Working…"
//               })
//             );
//             break;

//           case "rows_preview":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 rows: evt.rows || [],
//                 row_count: evt.row_count ?? (evt.rows?.length || 0)
//               })
//             );
//             break;

//           // case "narrative":
//           //   // evt.obj: { opener, insights[], recommendations[], next_step }
//           //   const n = evt.obj || {};
//           //   const humanSummary = [
//           //     n.opener,
//           //     ...(Array.isArray(n.insights) ? n.insights.map(i => `• ${i}`) : []),
//           //     ...(Array.isArray(n.recommendations) && n.recommendations.length ? ["", "Recommendations:", ...n.recommendations.map(r => `• ${r}`)] : []),
//           //     n.next_step ? `Next: ${n.next_step}` : null
//           //   ].filter(Boolean).join('\n');
//           //   setConversationsData(prev =>
//           //     patchAssistantMsg(prev, activeConversationId, assistantId, {
//           //       summary: humanSummary
//           //     })
//           //   );
//           //   break;

//           case "narrative":
//             const n = evt.obj || {};
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 narrative: {
//                   opener: n.opener || "",
//                   insights: n.insights || [],
//                   recommendations: n.recommendations || [],
//                   next_step: n.next_step || ""
//                 }
//               })
//             );
//             break;

//           case "narrative_opener":
//   setConversationsData(prev =>
//     patchAssistantMsg(prev, activeConversationId, assistantId, {
//       conversational_opener: evt.text || ""
//     })
//   );
//   break;

//           case "chart_config":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 chart_config: evt.config || null
//               })
//             );
//             break;

//           case "final":
//             // backend sends: { payload: { answer, rows, summary, recommendation, ... } }
//             const p = evt.payload || {};
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: p.answer || "",
//                 answer: p.answer || "",
//                 rows: Array.isArray(p.rows) ? p.rows : [],
//                 row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
//                 summary: p.summary ?? "",
//                 recommendation: p.recommendation ?? "",
//                 chart_config: p.chart_config ?? null,
//                 conversational_opener: p.conversational_opener || ""

//               })
//             );
//             break;
//         }
//       });
//     } else {
//       // 4B) NON-stream path (your current code)
//       const response = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       const data = await response.json();

//       setConversationsData(prev =>
//         patchAssistantMsg(prev, activeConversationId, assistantId, {
//           content: data.answer || "No response generated.",
//           answer: data.answer || "No response generated.",
//           chart_config: data.chart_config,
//           summary: data.summary || null,
//           rows: data.rows || [],
//           recommendation: data.recommendation || null,
//           session_id: sessionIdRef.current,
//           query_used: data.query_used || null
//         })
//       );
//     }
//   } catch (err) {
//     console.error("❌ Backend error:", err);
//     setConversationsData(prev =>
//       patchAssistantMsg(prev, activeConversationId, assistantId, {
//         content: "Sorry — something went wrong.",
//         summary: "",
//         rows: []
//       })
//     );
//   } finally {
//     setIsLoading(false);
//   }
// }, [input, activeConversationId, connectedDbDetails, uploadedFilename, setConversationsData, activeSource]);
// ''''sessiondb


// const handleSend = useCallback(async () => {
//   if (!input.trim()) return;

//   const userMessage = { role: "user", content: input, timestamp: Date.now() };
//   setInput("");
//   setIsLoading(true);
//   setSuggestions([]);

//   // 1) add USER message
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), userMessage] }
//         : conv
//     )
//   );

//   // ✅ Resolve sessionId consistently
//   const storedSession = sessionStorage.getItem("db_session_id");
//   const sessionId = storedSession || sessionIdRef.current;

//   // 2) decide endpoint + payload (your same logic)
//   let payload = { question: userMessage.content, session_id: sessionId };
//   let endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//   let useStream = false;

//   if (activeSource === 'file' && uploadedFilename) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;   // << use streaming backend
//       useStream = true;
//       payload = { question: userMessage.content, session_id: uploadedFilename.split("_")[0] };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = { question: userMessage.content, session_id: uploadedFilename.split("_")[0] };
//     }
//   } else if (activeSource === 'pdf') {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: sessionId };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask/`;
//       useStream = false;
//       payload = { query: userMessage.content, session_id: sessionId };
//     }
//   } else if (activeSource === 'database' && connectedDbDetails) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         question: input,
//         db_schema: connectedDbDetails.database
//       })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;  // << stream
//       useStream = true;
//       payload = {
//         question: userMessage.content,
//         session_id: sessionId, // ✅ unified session id
//         user_id: "test_user_001",
//         db_credentials: {
//           host: connectedDbDetails.host,
//           port: connectedDbDetails.port,
//           database: connectedDbDetails.database,
//           user: connectedDbDetails.user,
//           password: connectedDbDetails.password
//         }
//       };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = { question: userMessage.content, session_id: sessionId };
//     }
//   }

//   // 3) pre-append a SKELETON assistant message; keep a client id to patch it
//   const assistantId = crypto.randomUUID();
//   const skeleton = {
//     _mid: assistantId,
//     role: "assistant",
//     content: "Thinking…",
//     timestamp: Date.now(),
//     rows: [],
//     summary: "",
//     recommendation: "",
//     chart_config: null,
//     session_id: sessionId, // ✅ unified session id
//     question: userMessage.content,
//     answer: "",
//     feedbackSubmitted: false
//   };
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), skeleton] }
//         : conv
//     )
//   );

//   try {
//     if (useStream) {
//       // 4A) STREAMING path
//       const resp = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Accept": "application/x-ndjson"
//         },
//         body: JSON.stringify(payload)
//       });
//       if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

//       await readNdjson(resp, (evt) => {
//         switch (evt.event) {
//           case "rag_debug":
//             console.log("🔎 [RAG DEBUG] Matches:", evt.matches);
//             break;

//           case "phase":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: evt.message || "Working…"
//               })
//             );
//             break;

//           case "rows_preview":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 rows: evt.rows || [],
//                 row_count: evt.row_count ?? (evt.rows?.length || 0)
//               })
//             );
//             break;

//           case "narrative":
//             const n = evt.obj || {};
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 narrative: {
//                   opener: n.opener || "",
//                   insights: n.insights || [],
//                   recommendations: n.recommendations || [],
//                   next_step: n.next_step || ""
//                 }
//               })
//             );
//             break;

//           case "narrative_opener":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 conversational_opener: evt.text || ""
//               })
//             );
//             break;

//           case "chart_config":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 chart_config: evt.config || null
//               })
//             );
//             break;

//           case "final":
//             const p = evt.payload || {};

//             // 🔑 Sync session id if backend rebuilt a new one
//             if (p.session_id && p.session_id !== sessionIdRef.current) {
//               console.log("🔄 Updating session_id from backend:", p.session_id);
//               sessionIdRef.current = p.session_id;
//               sessionStorage.setItem("db_session_id", p.session_id);
//             }

//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: p.answer || "",
//                 answer: p.answer || "",
//                 rows: Array.isArray(p.rows) ? p.rows : [],
//                 row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
//                 summary: p.summary ?? "",
//                 recommendation: p.recommendation ?? "",
//                 chart_config: p.chart_config ?? null,
//                 sql: p.query_used || "",          // 👈 show SQL
//                 response_time: p.response_time || "" , // 👈 show execution time  // 👈 ADD THIS
//                 conversational_opener: p.conversational_opener || ""
//               })
//             );
//             break;

//         }
//       });
//     } else {
//       // 4B) NON-stream path (your current code)
//       const response = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       const data = await response.json();

//       setConversationsData(prev =>
//         patchAssistantMsg(prev, activeConversationId, assistantId, {
//           content: data.answer || "No response generated.",
//           answer: data.answer || "No response generated.",
//           chart_config: data.chart_config,
//           summary: data.summary || null,
//           rows: data.rows || [],
//           recommendation: data.recommendation || null,
//           session_id: sessionId, // ✅ unified session id
//           query_used: data.query_used || null,
//           // sql: p.query_used || "",  
//           sql: data.query_used ?? "",
//           response_time: data.response_time ?? ""  // 👈 exec time       // 👈 show SQL
//           // response_time: p.response_time || ""  // 👈 show execution time
//         })
//       );
//     }
//   } catch (err) {
//     console.error("❌ Backend error:", err);
//     setConversationsData(prev =>
//       patchAssistantMsg(prev, activeConversationId, assistantId, {
//         content: "Sorry — something went wrong.",
//         summary: "",
//         rows: []
//       })
//     );
//   } finally {
//     setIsLoading(false);
//   }
// }, [input, activeConversationId, connectedDbDetails, uploadedFilename, setConversationsData, activeSource]);

// 710
// const handleSend = useCallback(async () => {
//   if (!input.trim()) return;

//   const userMessage = { role: "user", content: input, timestamp: Date.now() };
//   setInput("");
//   setIsLoading(true);
//   setSuggestions([]);

//   // 1) add USER message
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), userMessage] }
//         : conv
//     )
//   );

//   // ✅ Resolve sessionId consistently
//   const storedSession = sessionStorage.getItem("db_session_id");
//   const sessionId = storedSession || sessionIdRef.current;

//   // ✅ Get user_id from localStorage (or fallback)
//   const user = JSON.parse(localStorage.getItem("user"));
//   const userId = user?.id || "default_user";

//   // 2) decide endpoint + payload (your same logic)
//   let payload = { question: userMessage.content, session_id: sessionId, user_id: userId };
//   let endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//   let useStream = false;

//   if (activeSource === 'file' && uploadedFilename) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     const fileSessionId = uploadedFilename.split("_")[0];
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId };
//     }
//   } else if (activeSource === 'pdf') {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: sessionId, user_id: userId };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask/`;
//       useStream = false;
//       payload = { query: userMessage.content, session_id: sessionId, user_id: userId };
//     }
//   } else if (activeSource === 'database' && connectedDbDetails) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         question: input,
//         db_schema: connectedDbDetails.database
//       })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = {
//         question: userMessage.content,
//         session_id: sessionId,
//         user_id: userId, // ✅ PASS ACTUAL USER_ID
//         db_credentials: {
//           host: connectedDbDetails.host,
//           port: connectedDbDetails.port,
//           database: connectedDbDetails.database,
//           user: connectedDbDetails.user,
//           password: connectedDbDetails.password
//         }
//       };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = {
//         question: userMessage.content,
//         session_id: sessionId,
//         user_id: userId // ✅ Add user_id for consistency
//       };
//     }
//   }

//   // 3) pre-append a SKELETON assistant message
//   const assistantId = crypto.randomUUID();
//   const skeleton = {
//     _mid: assistantId,
//     role: "assistant",
//     content: "Thinking…",
//     timestamp: Date.now(),
//     rows: [],
//     summary: "",
//     recommendation: "",
//     chart_config: null,
//     session_id: sessionId,
//     question: userMessage.content,
//     answer: "",
//     feedbackSubmitted: false
//   };
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), skeleton] }
//         : conv
//     )
//   );

//   try {
//     if (useStream) {
//       const resp = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Accept": "application/x-ndjson"
//         },
//         body: JSON.stringify(payload)
//       });
//       if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

//       await readNdjson(resp, (evt) => {
//         switch (evt.event) {
//           case "rag_debug":
//             console.log("🔎 [RAG DEBUG] Matches:", evt.matches);
//             break;

//           case "phase":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: evt.message || "Working…"
//               })
//             );
//             break;

//           case "rows_preview":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 rows: evt.rows || [],
//                 row_count: evt.row_count ?? (evt.rows?.length || 0)
//               })
//             );
//             break;

//           case "narrative":
//             const n = evt.obj || {};
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 narrative: {
//                   opener: n.opener || "",
//                   insights: n.insights || [],
//                   recommendations: n.recommendations || [],
//                   next_step: n.next_step || ""
//                 }
//               })
//             );
//             break;

//           case "narrative_opener":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 conversational_opener: evt.text || ""
//               })
//             );
//             break;

//           case "chart_config":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 chart_config: evt.config || null
//               })
//             );
//             break;

//           case "final":
//             const p = evt.payload || {};
//             if (p.session_id && p.session_id !== sessionIdRef.current) {
//               console.log("🔄 Updating session_id from backend:", p.session_id);
//               sessionIdRef.current = p.session_id;
//               sessionStorage.setItem("db_session_id", p.session_id);
//             }

//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: p.answer || "",
//                 answer: p.answer || "",
//                 rows: Array.isArray(p.rows) ? p.rows : [],
//                 row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
//                 summary: p.summary ?? "",
//                 recommendation: p.recommendation ?? "",
//                 chart_config: p.chart_config ?? null,
//                 sql: p.query_used || "",
//                 response_time: p.response_time || "",
//                 conversational_opener: p.conversational_opener || ""
//               })
//             );
//             break;
//         }
//       });
//     } else {
//       const response = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       const data = await response.json();

//       setConversationsData(prev =>
//         patchAssistantMsg(prev, activeConversationId, assistantId, {
//           content: data.answer || "No response generated.",
//           answer: data.answer || "No response generated.",
//           chart_config: data.chart_config,
//           summary: data.summary || null,
//           rows: data.rows || [],
//           recommendation: data.recommendation || null,
//           session_id: sessionId,
//           query_used: data.query_used || null,
//           sql: data.query_used ?? "",
//           response_time: data.response_time ?? ""
//         })
//       );
//     }
//   } catch (err) {
//     console.error("❌ Backend error:", err);
//     setConversationsData(prev =>
//       patchAssistantMsg(prev, activeConversationId, assistantId, {
//         content: "Sorry — something went wrong.",
//         summary: "",
//         rows: []
//       })
//     );
//   } finally {
//     setIsLoading(false);
//   }
// }, [input, activeConversationId, connectedDbDetails, uploadedFilename, setConversationsData, activeSource]);

// Replace your existing handleSend function with this updated version

// const handleSend = useCallback(async () => {
//   if (!input.trim()) return;

//   const userMessage = { role: "user", content: input, timestamp: Date.now() };
//   const currentInput = input; // Store before clearing
//   setInput("");
//   setIsLoading(true);
//   setSuggestions([]);

//   // 1) add USER message
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), userMessage] }
//         : conv
//     )
//   );

//   // ✅ Resolve sessionId consistently
//   const storedSession = sessionStorage.getItem("db_session_id");
//   const sessionId = storedSession || sessionIdRef.current;

//   // ✅ Get user_id from localStorage (or fallback)
//   const user = JSON.parse(localStorage.getItem("user"));
//   const userId = user?.id || "default_user";

//   // 2) decide endpoint + payload (your same logic)
//   let payload = { question: userMessage.content, session_id: sessionId, user_id: userId };
//   let endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//   let useStream = false;

//   if (activeSource === 'file' && uploadedFilename) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     const fileSessionId = uploadedFilename.split("_")[0];
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId, confirm_run: false };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId };
//     }
//   } else if (activeSource === 'pdf') {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: sessionId, user_id: userId, confirm_run: false };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask/`;
//       useStream = false;
//       payload = { query: userMessage.content, session_id: sessionId, user_id: userId };
//     }
//   } else if (activeSource === 'database' && connectedDbDetails) {
//   const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       question: currentInput,
//       db_schema: connectedDbDetails.database
//     })
//   }).then(r => r.json());
  
//   const yes = intent.answer.trim().toLowerCase().startsWith("yes");
  
//   if (yes) {
//     endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//     useStream = true;
//     payload = {
//       question: userMessage.content,
//       session_id: sessionId,
//       user_id: userId,
//       confirm_run: false
//       // ✅ REMOVED: db_credentials (backend will use session data)
//     };
//   } else {
//     endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//     useStream = false;
//     payload = {
//       question: userMessage.content,
//       session_id: sessionId,
//       user_id: userId
//     };
//   }
// }

//   // 3) pre-append a SKELETON assistant message
//   const assistantId = crypto.randomUUID();
//   const skeleton = {
//     _mid: assistantId,
//     role: "assistant",
//     content: "Generating SQL query...",
//     timestamp: Date.now(),
//     rows: [],
//     summary: "",
//     recommendation: "",
//     chart_config: null,
//     session_id: sessionId,
//     question: userMessage.content,
//     answer: "",
//     feedbackSubmitted: false
//   };
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), skeleton] }
//         : conv
//     )
//   );

//   try {
//     if (useStream) {
//       const resp = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Accept": "application/x-ndjson"
//         },
//         body: JSON.stringify(payload)
//       });
//       if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

//       await readNdjson(resp, (evt) => {
//         switch (evt.event) {
//           case "rag_debug":
//             console.log("🔎 [RAG DEBUG] Matches:", evt.matches);
//             break;

//           case "phase":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: evt.message || "Working…"
//               })
//             );
//             break;

//           // ✅ NEW: Handle SQL generation event - Show popup
//           case "sql_generated":
//             console.log("📝 SQL Generated, showing popup...");
//             setPendingSqlConfirmation({
//               assistantId,
//               sql: evt.sql,
//               explanation: evt.explanation || "",
//               question: userMessage.content,
//               sessionId,
//               userId,
//               endpoint,
//               payload: { ...payload, confirm_run: true }
//             });
//             setShowSqlModal(true);
//             setIsLoading(false);
            
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: "SQL query generated. Awaiting your approval...",
//                 sql: evt.sql
//               })
//             );
//             break;

//           case "rows_preview":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 rows: evt.rows || [],
//                 row_count: evt.row_count ?? (evt.rows?.length || 0),
//                 content: "Query executed successfully."
//               })
//             );
//             break;

//           case "insights":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 insights: evt.list || []
//               })
//             );
//             break;

//           case "recommendations":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 recommendation: evt.list?.join("\n") || ""
//               })
//             );
//             break;

//           case "narrative":
//             const n = evt.obj || {};
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 narrative: {
//                   opener: n.opener || "",
//                   insights: n.insights || [],
//                   recommendations: n.recommendations || [],
//                   next_step: n.next_step || ""
//                 }
//               })
//             );
//             break;

//           case "narrative_opener":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 conversational_opener: evt.text || ""
//               })
//             );
//             break;

//           case "chart_config":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 chart_config: evt.config || null
//               })
//             );
//             break;

//           case "final":
//             const p = evt.payload || {};
//             if (p.session_id && p.session_id !== sessionIdRef.current) {
//               console.log("🔄 Updating session_id from backend:", p.session_id);
//               sessionIdRef.current = p.session_id;
//               sessionStorage.setItem("db_session_id", p.session_id);
//             }

//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: p.answer || "",
//                 answer: p.answer || "",
//                 rows: Array.isArray(p.rows) ? p.rows : [],
//                 row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
//                 summary: p.summary ?? "",
//                 recommendation: p.recommendation ?? "",
//                 chart_config: p.chart_config ?? null,
//                 sql: p.query_used || "",
//                 response_time: p.response_time || "",
//                 conversational_opener: p.conversational_opener || ""
//               })
//             );
//             break;
//         }
//       });
//     } else {
//       const response = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
//       const data = await response.json();

//       setConversationsData(prev =>
//         patchAssistantMsg(prev, activeConversationId, assistantId, {
//           content: data.answer || "No response generated.",
//           answer: data.answer || "No response generated.",
//           chart_config: data.chart_config,
//           summary: data.summary || null,
//           rows: data.rows || [],
//           recommendation: data.recommendation || null,
//           session_id: sessionId,
//           query_used: data.query_used || null,
//           sql: data.query_used ?? "",
//           response_time: data.response_time ?? ""
//         })
//       );
//     }
//   } catch (err) {
//     console.error("❌ Backend error:", err);
//     setConversationsData(prev =>
//       patchAssistantMsg(prev, activeConversationId, assistantId, {
//         content: "Sorry — something went wrong.",
//         summary: "",
//         rows: []
//       })
//     );
//   } finally {
//     if (!showSqlModal) {
//       setIsLoading(false);
//     }
//   }
// }, [input, activeConversationId, connectedDbDetails, uploadedFilename, setConversationsData, activeSource]);

  const handleSend = useCallback(async () => {
  if (!input.trim()) return;

  const userMessage = { role: "user", content: input, timestamp: Date.now() };
  const currentInput = input;
  setInput("");
  setIsLoading(true);
  setSuggestions([]);

  // Add USER message
  setConversationsData(prev =>
    prev.map(conv =>
      conv.id === activeConversationId
        ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), userMessage] }
        : conv
    )
  );

  // ✅ Get session ID
  const storedSession = sessionStorage.getItem("db_session_id");
  const sessionId = storedSession || sessionIdRef.current;

  console.log("🔍 Session ID Debug:", {
    storedSession,
    sessionIdRef: sessionIdRef.current,
    finalSessionId: sessionId,
    connectedDbDetails: connectedDbDetails?.session_id,
    activeSource
  });

  // ✅ VALIDATE SESSION FOR DATABASE QUERIES
  if (activeSource === 'database') {
    if (!sessionId) {
      console.error("❌ No session ID available for database query");
      toast.error("No active database session. Please reconnect.");
      setIsLoading(false);
      return;
    }

    const sessionCheck = await checkSession(sessionId);
    if (!sessionCheck.valid) {
      console.error("❌ Session is invalid:", sessionCheck.message);
      sessionStorage.removeItem("db_session_id");
      sessionIdRef.current = null;
      toast.error("Your database session has expired. Please reconnect.", { duration: 5000 });
      setIsLoading(false);
      return;
    }
    console.log("✅ Session validated successfully");
  }

  // Get user_id
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?.id || "default_user";

  // Decide endpoint + payload
  let payload = { question: userMessage.content, session_id: sessionId, user_id: userId };
  let endpoint = `${API_BASE_URL}/api/ask_qwen/`;
  let useStream = false;

  if (activeSource === 'file' && uploadedFilename) {
    const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: userMessage.content })
    }).then(r => r.json());
    const yes = intent.answer.trim().toLowerCase().startsWith("yes");
    const fileSessionId = uploadedFilename.split("_")[0];
    if (yes) {
      endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
      useStream = true;
      payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId, confirm_run: false };
    } else {
      endpoint = `${API_BASE_URL}/api/ask_qwen/`;
      useStream = false;
      payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId };
    }
  } else if (activeSource === 'pdf') {
    const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: userMessage.content })
    }).then(r => r.json());
    const yes = intent.answer.trim().toLowerCase().startsWith("yes");
    if (yes) {
      endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
      useStream = true;
      payload = { question: userMessage.content, session_id: sessionId, user_id: userId, 
        // confirm_run: false
       };
    } else {
      endpoint = `${API_BASE_URL}/api/ask/`;
      useStream = false;
      payload = { query: userMessage.content, session_id: sessionId, user_id: userId };
    }
  } else if (activeSource === 'database' && connectedDbDetails) {
    const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: currentInput,
        db_schema: connectedDbDetails.database
      })
    }).then(r => r.json());

    const yes = intent.answer.trim().toLowerCase().startsWith("yes");

    if (yes) {
      endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
      useStream = true;
      payload = {
        question: userMessage.content,
        session_id: sessionId,
        user_id: userId,
        // confirm_run: false,
        confirm_2024_conversion: false  // ✅ ADD THIS LINE
      };
    } else {
      endpoint = `${API_BASE_URL}/api/ask_qwen/`;
      useStream = false;
      payload = {
        question: userMessage.content,
        session_id: sessionId,
        user_id: userId
      };
    }
  }

  console.log("📤 Sending request:", {
    endpoint,
    payload: { ...payload, user_id: "***" },
    useStream
  });

  // Pre-append skeleton assistant message (now includes narrative fields)
  const assistantId = crypto.randomUUID();
  const skeleton = {
    _mid: assistantId,
    role: "assistant",
    content: "Processing stay on...",
    timestamp: Date.now(),
    rows: [],
    summary: "",
    recommendation: "",
    chart_config: null,
    session_id: sessionId,
    question: userMessage.content,
    answer: "",
    feedbackSubmitted: false,
    conversational_opener: "",
    narrative: { opener: "", insights: [], recommendations: [], next_step: "" },
    sql: "",
    row_count: 0,
    response_time: ""
  };
  setConversationsData(prev =>
    prev.map(conv =>
      conv.id === activeConversationId
        ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), skeleton] }
        : conv
    )
  );

  try {
    if (useStream) {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/x-ndjson" },
        body: JSON.stringify(payload)
      });

      if (!resp.ok) {
        const errorText = await resp.text();
        console.error("❌ Server error:", resp.status, errorText);
        if (resp.status === 404 && errorText.includes('session')) {
          sessionStorage.removeItem("db_session_id");
          sessionIdRef.current = null;
          toast.error("Your session has expired. Please reconnect to the database.", { duration: 5000 });
        }
        throw new Error(`HTTP ${resp.status}: ${errorText}`);
      }

      await readNdjson(resp, (evt) => {
        handleStreamEvent(evt, assistantId, sessionId, payload);
      });
    } else {
      // Non-streaming request
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("❌ Server error:", response.status, errorText);
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          content: data.answer || "No response generated.",
          answer: data.answer || "No response generated.",
          chart_config: data.chart_config,
          summary: data.summary || null,
          rows: data.rows || [],
          recommendation: data.recommendation || null,
          session_id: sessionId,
          query_used: data.query_used || null,
          sql: data.query_used ?? "",
          response_time: data.response_time ?? ""
        })
      );
    }
  } catch (err) {
    console.error("❌ Backend error:", err);
    toast.error(`Error: ${err.message}`);
    setConversationsData(prev =>
      patchAssistantMsg(prev, activeConversationId, assistantId, {
        content: `Sorry — something went wrong: ${err.message}`,
        summary: "",
        rows: []
      })
    );
  } finally {
    setIsLoading(false); 
    // if (!showSqlModal) {
    //   setIsLoading(false);
    // }
  }
}, [input, activeConversationId, connectedDbDetails, uploadedFilename, setConversationsData, activeSource, showSqlModal]);


// ============================================================================
// HELPER FUNCTION: Send with Year Conversion
// ============================================================================



  // ============================================================================
  // HANDLE STREAM EVENTS
  // ============================================================================

  const handleStreamEvent = (evt, assistantId, sessionId, payload) => {
  switch (evt.event) {
    case "phase":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          content: evt.message || "Working…"
        })
      );
      break;

      case "year_conversion_required":
      console.log("⚠️ Year conversion required:", evt);
      
      setPendingYearConversion({
        original_question: evt.original_question,
        suggested_question: evt.suggested_question,
        details: evt.details,
        affected_tables: evt.affected_tables,
        assistantId: assistantId,
        fromSqlModal: false
      });
      setShowYearConversionModal(true);
      setIsLoading(false);
      
      // setConversationsData(prev =>
      //   patchAssistantMsg(prev, activeConversationId, assistantId, {
      //     content: "⚠️ Year 2025 data not available. Please confirm to use 2024 data instead.",
      //   })
      // );
      break;

    // MODIFY the existing sql_generated case:
  //   case "sql_generated":
  // console.log("📝 SQL Generated:", evt.sql);
  
  // // ✅ CHECK FOR YEAR MISMATCH IN SQL
  // const yearMismatch = detectYearMismatchInSQL(payload.question, evt.sql);
  
  // if (yearMismatch) {
  //   console.log("⚠️ Detected 2025 in question but stage tables in SQL!");
    
  //   setPendingYearConversion({
  //     ...yearMismatch,
  //     assistantId: assistantId,
  //     fromSqlModal: true
  //   });
  //   setShowYearConversionModal(true);
  //   setIsLoading(false);
    
  //   // Keep SQL modal data for potential regeneration
  //   setPendingSqlConfirmation({
  //     assistantId,
  //     sql: evt.sql,
  //     explanation: evt.explanation || "",
  //     question: payload.question,
  //     sessionId,
  //     userId: payload.user_id,
  //     endpoint: `${API_BASE_URL}/api/ask_question_stream/`,
  //     payload: { ...payload, confirm_run: true }
  //   });
    
  //   setConversationsData(prev =>
  //     patchAssistantMsg(prev, activeConversationId, assistantId, {
  //       content: "⚠️ Year mismatch detected. Please confirm year conversion...",
  //       sql: evt.sql
  //     })
  //   );
    
  //   return; // ✅ CRITICAL: Don't show SQL modal yet, wait for year conversion
  // }
  
  // // ✅ Normal SQL generation flow (no year mismatch)
  // console.log("📝 SQL Generated, showing popup...");
  // setPendingSqlConfirmation({
  //   assistantId,
  //   sql: evt.sql,
  //   explanation: evt.explanation || "",
  //   question: payload.question,
  //   sessionId,
  //   userId: payload.user_id,
  //   endpoint: `${API_BASE_URL}/api/ask_question_stream/`,
  //   payload: { ...payload, confirm_run: true }
  // });
  // setShowSqlModal(true);
  // setIsLoading(false);

  // setConversationsData(prev =>
  //   patchAssistantMsg(prev, activeConversationId, assistantId, {
  //     content: "SQL query generated. But cancelling the process please ask the new question...",
  //     sql: evt.sql
  //   })
  // );
  // break;

    // case "sql_confirmed":
    //   console.log("🚀 Executing SQL:", evt.sql || "(no SQL text)");
    //   setConversationsData(prev =>
    //     patchAssistantMsg(prev, activeConversationId, assistantId, {
    //       content: "Executing approved query...",
    //       sql: evt.sql || ""
    //     })
    //   );
    //   break;

    // case "sql_generated":
    //   console.log("📝 SQL Generated:", evt.sql); // ✅ ADD THIS LINE
    //   console.log("📝 SQL Generated, showing popup...");
    //   setPendingSqlConfirmation({
    //     assistantId,
    //     sql: evt.sql,
    //     explanation: evt.explanation || "",
    //     question: payload.question,
    //     sessionId,
    //     userId: payload.user_id,
    //     endpoint: `${API_BASE_URL}/api/ask_question_stream/`,
    //     payload: { ...payload, confirm_run: true },
    //   });
    //   setShowSqlModal(true);
    //   setIsLoading(false);

    //   setConversationsData(prev =>
    //     patchAssistantMsg(prev, activeConversationId, assistantId, {
    //       content: "SQL query generated. Awaiting your approval...",
    //       sql: evt.sql
    //     })
    //   );
    //   break;

    // case "sql_confirmed":
    //   console.log("🚀 Executing SQL:", evt.sql || "(no SQL text)");
    //   setConversationsData(prev =>
    //     patchAssistantMsg(prev, activeConversationId, assistantId, {
    //       content: "Executing approved query...",
    //       sql: evt.sql || ""
    //     })
    //   );
    //   break;

    case "rows_preview":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          rows: evt.rows || [],
          row_count: evt.row_count ?? (evt.rows?.length || 0),
          content: "Query executed successfully."
        })
      );
      break;

    case "execution_complete":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          row_count: evt.row_count ?? 0,
          response_time: evt.execution_time ?? ""
        })
      );
      break;

    // case "narrative_opener":
    //   setConversationsData(prev =>
    //     patchAssistantMsg(prev, activeConversationId, assistantId, {
    //       conversational_opener: evt.text || "",
    //       narrative: { opener: evt.text || "" }
    //     })
    //   );
    //   break;
    case "narrative_opener":
        // ✅ Only use opener if we have matching row counts
        const currentRows = messages.find(m => m._mid === assistantId)?.row_count || 0;
        if (currentRows > 0) {
          setConversationsData(prev =>
            patchAssistantMsg(prev, activeConversationId, assistantId, {
              conversational_opener: evt.text || ""
            })
          );
        } else {
          console.warn("⚠️ Ignoring opener - no rows yet");
        }
        break;

    

    case "insights":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          narrative: { insights: Array.isArray(evt.list) ? evt.list : [] }
        })
      );
      break;

    // backend sometimes emits a single "recommendation" (string) or "recommendations" (string[])
    case "recommendation":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          recommendation: typeof evt.text === "string" ? evt.text : (Array.isArray(evt.list) ? evt.list.join("\n") : ""),
          narrative: { recommendations: Array.isArray(evt.list) ? evt.list : (evt.text ? [evt.text] : []) }
        })
      );
      break;

    case "recommendations":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          recommendation: Array.isArray(evt.list) ? evt.list.join("\n") : "",
          narrative: { recommendations: Array.isArray(evt.list) ? evt.list : [] }
        })
      );
      break;

    case "next_step":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          narrative: { next_step: evt.text || "" }
        })
      );
      break;

    case "chart_config":
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          chart_config: evt.config || null
        })
      );
      break;

    case "narrative": // full object
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          conversational_opener: evt.obj?.opener || "",
          narrative: {
            opener: evt.obj?.opener || "",
            insights: evt.obj?.insights || [],
            recommendations: evt.obj?.recommendations || [],
            next_step: evt.obj?.next_step || ""
          }
        })
      );
      break;


    case "final":
      const p = evt.payload || {};
      
      // ✅ Log what we received
      console.log("📦 Final payload corpus flags:", {
        from_corpus: p.from_corpus,
        corpus_id: p.corpus_id,
        hide_feedback: p.hide_feedback,
        corpus_similarity: p.corpus_similarity
      });
      
      if (p.session_id && p.session_id !== sessionIdRef.current) {
        console.log("🔄 Updating session_id from backend:", p.session_id);
        sessionIdRef.current = p.session_id;
        sessionStorage.setItem("db_session_id", p.session_id);
      }
      
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          content: p.answer || "",
          answer: p.answer || "",
          rows: Array.isArray(p.rows) ? p.rows : [],
          row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
          summary: p.summary ?? "",
          recommendation: p.recommendation ?? "",
          chart_config: p.chart_config ?? null,
          sql: p.query_used || "",
          response_time: p.response_time || "",
          conversational_opener: p.conversational_opener || "",
          narrative: p.narrative ? {
            opener: p.narrative.opener || "",
            insights: p.narrative.insights || [],
            recommendations: p.narrative.recommendations || [],
            next_step: p.narrative.next_step || ""
          } : undefined,
          
          // ✅ ADD THESE CORPUS FLAGS!
          from_corpus: p.from_corpus || false,
          corpus_id: p.corpus_id || null,
          hide_feedback: p.hide_feedback || false,
          corpus_similarity: p.corpus_similarity || null,
          corpus_match_type: p.corpus_match_type || null,
          
          // ✅ Auto-mark corpus responses as feedback submitted
          feedbackSubmitted: p.from_corpus ? true : false
        })
      );
      break;

    // case "final":
    //   const p = evt.payload || {};
    //   if (p.session_id && p.session_id !== sessionIdRef.current) {
    //     console.log("🔄 Updating session_id from backend:", p.session_id);
    //     sessionIdRef.current = p.session_id;
    //     sessionStorage.setItem("db_session_id", p.session_id);
    //   }
    //   setConversationsData(prev =>
    //     patchAssistantMsg(prev, activeConversationId, assistantId, {
    //       content: p.answer || "",
    //       answer: p.answer || "",
    //       rows: Array.isArray(p.rows) ? p.rows : [],
    //       row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
    //       summary: p.summary ?? "",
    //       recommendation: p.recommendation ?? "",
    //       chart_config: p.chart_config ?? null,
    //       sql: p.query_used || "",
    //       response_time: p.response_time || "",
    //       conversational_opener: p.conversational_opener || "",
    //       narrative: p.narrative ? {
    //         opener: p.narrative.opener || "",
    //         insights: p.narrative.insights || [],
    //         recommendations: p.narrative.recommendations || [],
    //         next_step: p.narrative.next_step || ""
    //       } : undefined
    //     })
    //   );
    //   break;

    case "error":
      console.error("❌ Stream error:", evt.message);
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          content: `❌ ${evt.message || "An error occurred"}`,
          error: true
        })
      );
      setIsLoading(false);
      break;

    default:
      console.log("📨 Unhandled event:", evt.event);
  }
};



// ============================================================================
// HELPER FUNCTION: Check if SQL contains stage tables and 2025
// ============================================================================
const detectYearMismatchInSQL = (question, sql) => {
  // Check if question mentions 2025
  const has2025InQuestion = /\b2025\b/i.test(question);
  
  if (!has2025InQuestion) return null;
  
  // Check if SQL uses stage.app_main_2024 or stage.loan_main_2024
  const usesStageAppMain = /stage\.app_main_2024/i.test(sql);
  const usesStageLoanMain = /stage\.loan_main_2024/i.test(sql);
  
  if (usesStageAppMain || usesStageLoanMain) {
    const affectedTables = [];
    if (usesStageAppMain) affectedTables.push('stage.app_main_2024');
    if (usesStageLoanMain) affectedTables.push('stage.loan_main_2024');
    
    // Convert question from 2025 to 2024
    const suggestedQuestion = question.replace(/\b2025\b/gi, '2024');
    
    return {
      original_question: question,
      suggested_question: suggestedQuestion,
      details: "The tables app_main and loan_main only contain data for the year 2024. Would you like to proceed with 2024 data instead?",
      affected_tables: affectedTables
    };
  }
  
  return null;
};

// ============================================================================
// YEAR CONVERSION MODAL COMPONENT
// ============================================================================

const YearConversionModal = () => {
  if (!showYearConversionModal || !pendingYearConversion) return null;

  const [showCloseConfirm, setShowCloseConfirm] = React.useState(false);

  const handleCloseConfirmed = () => {
  // Close all popups and reset states
  setShowYearConversionModal(false);
  setPendingYearConversion(null);
  setShowCloseConfirm(false);
  setIsLoading(false);

  if (pendingYearConversion?.fromSqlModal) {
    setPendingSqlConfirmation(null);
    setShowSqlModal(false);
  }

  // 🧹 Remove any existing "Processing..." assistant messages
  setConversationsData(prev =>
    prev.map(conv =>
      conv.id === activeConversationId
        ? {
            ...conv,
            messages: conv.messages.filter(
              m =>
                !(
                  m.role === "assistant" &&
                  typeof m.content === "string" &&
                  m.content.trim().toLowerCase().startsWith("processing")
                )
            ),
          }
        : conv
    )
  );

  // 💬 Add the final "cancelled" message
  setConversationsData(prev =>
    prev.map(conv =>
      conv.id === activeConversationId
        ? {
            ...conv,
            messages: [
              ...conv.messages,
              {
                _mid: crypto.randomUUID(),
                role: "assistant",
                content: "🚫 Processing cancelled. Please ask a new question.",
                timestamp: Date.now(),
                rows: [],
                summary: "",
                recommendation: "",
                chart_config: null,
                feedbackSubmitted: false,
                conversational_opener: "",
                narrative: {
                  opener: "",
                  insights: [],
                  recommendations: [],
                  next_step: "",
                },
                sql: "",
                row_count: 0,
                response_time: "",
              },
            ],
          }
        : conv
    )
  );

  console.log("❌ Year conversion cancelled by user — processing removed.");
};



  const handleConversionDecision = (acceptConversion) => {
    if (acceptConversion) {
      console.log("✅ User accepted 2025 → 2024 conversion");
      
      const modifiedQuestion = pendingYearConversion.suggested_question;
      const assistantId = pendingYearConversion.assistantId;
      
      // ✅ REMOVE THE WARNING MESSAGE IMMEDIATELY
      setConversationsData(prev =>
        prev.map(conv =>
          conv.id === activeConversationId
            ? {
                ...conv,
                messages: conv.messages.filter(m => m._mid !== assistantId)
              }
            : conv
        )
      );
      
      // Close year conversion modal
      setShowYearConversionModal(false);
      const wasFromSqlModal = pendingYearConversion.fromSqlModal;
      setPendingYearConversion(null);
      
      // If from SQL modal, regenerate
      if (wasFromSqlModal && pendingSqlConfirmation) {
        setShowSqlModal(false);
        setPendingSqlConfirmation(null);
        
        // ✅ CREATE NEW ASSISTANT MESSAGE FOR REGENERATED QUERY
        const newAssistantId = crypto.randomUUID();
        const skeleton = {
          _mid: newAssistantId,
          role: "assistant",
          content: "🔄 Regenerating query with 2024 data...",
          timestamp: Date.now(),
          rows: [],
          summary: "",
          recommendation: "",
          chart_config: null,
          session_id: sessionIdRef.current,
          question: modifiedQuestion,
          answer: "",
          feedbackSubmitted: false,
          conversational_opener: "",
          narrative: { opener: "", insights: [], recommendations: [], next_step: "" },
          sql: "",
          row_count: 0,
          response_time: ""
        };
        
        setConversationsData(prev =>
          prev.map(conv =>
            conv.id === activeConversationId
              ? { ...conv, messages: [...conv.messages, skeleton] }
              : conv
          )
        );
        
        setTimeout(() => {
          handleSendWithYearConversion(modifiedQuestion, newAssistantId);
        }, 100);
      } else {
        // Normal flow - send new query
        setInput(modifiedQuestion);
        setTimeout(() => {
          handleSendWithYearConversion(modifiedQuestion);
        }, 100);
      }
      
    } else {
      console.log("❌ User declined year conversion");
      
      const assistantId = pendingYearConversion.assistantId || crypto.randomUUID();
      
      // ✅ REPLACE WARNING WITH ERROR MESSAGE
      const errorMsg = {
        _mid: assistantId,
        role: "assistant",
        content: "⚠️ The requested data for 2025 is not available. The tables `app_main` and `loan_main` only contain data for 2024. Please modify your question to use 2024 data or ask a different question.",
        timestamp: Date.now(),
        rows: [],
        summary: "",
        recommendation: "",
        chart_config: null,
        feedbackSubmitted: false,
        conversational_opener: "",
        narrative: { opener: "", insights: [], recommendations: [], next_step: "" },
        sql: "",
        row_count: 0,
        response_time: ""
      };
      
      setConversationsData(prev =>
        prev.map(conv =>
          conv.id === activeConversationId
            ? {
                ...conv,
                messages: [
                  ...conv.messages.filter(m => m._mid !== assistantId),
                  errorMsg
                ]
              }
            : conv
        )
      );
      
      setShowYearConversionModal(false);
      setPendingYearConversion(null);
      setIsLoading(false);
      
      if (pendingYearConversion.fromSqlModal) {
        setPendingSqlConfirmation(null);
        setShowSqlModal(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col relative">
        
        {/* Header */}
        <div className="relative px-6 py-4 flex items-center justify-between bg-gradient-to-r from-yellow-500 to-orange-500 rounded-t-2xl shadow-md">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚠️</span>
            <div>
              <h2 className="text-xl font-bold text-white drop-shadow-md">
                Data Availability Notice
              </h2>
              <p className="text-yellow-100 text-sm">
                Year 2025 data not available for these tables
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowCloseConfirm(true)}
            className="absolute top-3 right-4 text-white/90 hover:text-white 
                      hover:scale-110 transition-transform focus:outline-none"
            title="Close"
          >
            <div className="w-8 h-8 flex items-center justify-center rounded-full
                          bg-red-500/20 hover:bg-red-500 active:bg-red-600
                          shadow-sm transition-all">
              ✕
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* Message */}
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
            <h3 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
              <span>📊</span> Data Limitation
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              {pendingYearConversion.details}
            </p>
          </div>

          {/* Affected Tables */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <span>📋</span> Affected Tables
            </h3>
            <ul className="text-sm text-gray-700 space-y-1">
              {pendingYearConversion.affected_tables?.map((table, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-blue-500">•</span>
                  <code className="bg-gray-100 px-2 py-0.5 rounded font-mono text-xs">
                    {table}
                  </code>
                </li>
              ))}
            </ul>
          </div>

          {/* Question Comparison */}
          <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span>🔄</span> Proposed Conversion
            </h3>
            
            <div className="mb-3">
              <p className="text-xs font-semibold text-gray-600 mb-1">Original Question:</p>
              <div className="bg-white border border-red-200 p-3 rounded text-sm text-gray-700 relative">
                <span className="absolute -top-2 -left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                  2025
                </span>
                {pendingYearConversion.original_question}
              </div>
            </div>

            <div className="flex justify-center my-2">
              <span className="text-2xl text-blue-500">↓</span>
            </div>

            <div>
              <p className="text-xs font-semibold text-gray-600 mb-1">Will be converted to:</p>
              <div className="bg-white border border-green-200 p-3 rounded text-sm text-gray-700 relative">
                <span className="absolute -top-2 -left-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded">
                  2024
                </span>
                {pendingYearConversion.suggested_question}
              </div>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <span>ℹ️</span> What happens next?
            </h3>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              <li>Your question will be automatically modified to use 2024 data</li>
              <li>The SQL query will be regenerated using 2024 as the reference year</li>
              <li>You'll receive results based on available 2024 data</li>
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 px-6 py-4 flex items-center justify-end gap-3 border-t">
          <button
            onClick={() => handleConversionDecision(false)}
            className="px-6 py-3 bg-gray-400 text-white rounded-lg font-semibold hover:bg-gray-500 transition shadow-md flex items-center gap-2"
          >
            <span>❌</span> Cancel
          </button>
          <button
            onClick={() => handleConversionDecision(true)}
            className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition shadow-md flex items-center gap-2"
          >
            <span>✅</span> Yes, Use 2024 Data
          </button>
        </div>
      </div>

      {/* Close Confirmation Popup */}
      {showCloseConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[110]">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Cancel Year Conversion?
            </h2>
            <p className="text-gray-600 mb-6">
              If you close this dialog, your question will not be processed.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleCloseConfirmed}
                className="px-5 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
              >
                Yes, Cancel
              </button>
              <button
                onClick={() => setShowCloseConfirm(false)}
                className="px-5 py-2 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition"
              >
                No, Go Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


// ============================================================================
// ALSO UPDATE: handleSendWithYearConversion to NOT update existing message
// ============================================================================

const handleSendWithYearConversion = useCallback(async (question, existingAssistantId = null) => {
  if (!question?.trim()) return;

  const storedSession = sessionStorage.getItem("db_session_id");
  const sessionId = storedSession || sessionIdRef.current;

  if (!sessionId) {
    toast.error("No active session. Please connect to database first.");
    return;
  }

  setIsLoading(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?.id || "default_user";

  const payload = {
    question: question,
    session_id: sessionId,
    user_id: userId,
    // confirm_run: false,
    regenerate: true,
    confirm_2024_conversion: true
  };

  const endpoint = `${API_BASE_URL}/api/ask_question_stream/`;

  console.log("📤 Sending with year conversion:", payload);

  // ✅ ALWAYS CREATE NEW ASSISTANT MESSAGE (don't reuse existing warning)
  const assistantId = crypto.randomUUID();
  
  const skeleton = {
    _mid: assistantId,
    role: "assistant",
    content: "🔄 Processing with 2024 data...",
    timestamp: Date.now(),
    rows: [],
    summary: "",
    recommendation: "",
    chart_config: null,
    session_id: sessionId,
    question: question,
    answer: "",
    feedbackSubmitted: false,
    conversational_opener: "",
    narrative: { opener: "", insights: [], recommendations: [], next_step: "" },
    sql: "",
    row_count: 0,
    response_time: ""
  };
  
  setConversationsData(prev =>
    prev.map(conv =>
      conv.id === activeConversationId
        ? { 
            ...conv, 
            messages: [
              ...conv.messages.filter(m => !m.initial && m._mid !== existingAssistantId),
              skeleton
            ] 
          }
        : conv
    )
  );

  try {
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/x-ndjson" },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) {
      const errorText = await resp.text();
      console.error("❌ Server error:", resp.status, errorText);
      throw new Error(`HTTP ${resp.status}: ${errorText}`);
    }

    await readNdjson(resp, (evt) => {
      handleStreamEvent(evt, assistantId, sessionId, payload);
    });

  } catch (error) {
    console.error("❌ Error with year conversion:", error);
    toast.error(`Error: ${error.message}`);
    setConversationsData(prev =>
      patchAssistantMsg(prev, activeConversationId, assistantId, {
        content: `❌ Error: ${error.message}`,
        error: true
      })
    );
  } finally {
    setIsLoading(false); 
    // if (!showSqlModal) {
    //   setIsLoading(false);
    // }
  }
}, [activeConversationId, setConversationsData, showSqlModal]);


  // ============================================================================
  // SQL CONFIRMATION HANDLER
  // ============================================================================

  const handleSqlConfirmation = async (approve) => {
  if (!pendingSqlConfirmation) return;

  const { assistantId, sql, question, endpoint, payload } = pendingSqlConfirmation;

  setShowSqlModal(false);

  if (!approve) {
    setConversationsData(prev =>
      patchAssistantMsg(prev, activeConversationId, assistantId, {
        content: "❌ Query rejected. Regenerating SQL..."
      })
    );

    setPendingSqlConfirmation(null);
    setIsLoading(true);

    const regeneratePayload = { ...payload, confirm_run: false, regenerate: true };

    try {
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/x-ndjson" },
        body: JSON.stringify(regeneratePayload)
      });

      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      await readNdjson(resp, (evt) => {
        handleStreamEvent(evt, assistantId, payload.session_id, payload);
      });
    } catch (err) {
      console.error("❌ Regeneration failed:", err);
      setConversationsData(prev =>
        patchAssistantMsg(prev, activeConversationId, assistantId, {
          content: "❌ Failed to regenerate SQL. Please try again."
        })
      );
      setIsLoading(false);
    }
    return;
  }

  // Approved
  setIsLoading(true);
  console.log("✅ Approved SQL for execution:", sql); // ✅ ADD THIS LINE
  setConversationsData(prev =>
    patchAssistantMsg(prev, activeConversationId, assistantId, {
      content: "✅ Executing approved query...",
      sql: sql
    })
  );

  try {
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/x-ndjson" },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

    await readNdjson(resp, (evt) => {
      handleStreamEvent(evt, assistantId, payload.session_id, payload);
    });
  } catch (err) {
    console.error("❌ SQL execution error:", err);
    setConversationsData(prev =>
      patchAssistantMsg(prev, activeConversationId, assistantId, {
        content: "❌ SQL execution failed. Please try again."
      })
    );
  } finally {
    setIsLoading(false);
    setPendingSqlConfirmation(null);
  }
};

  // ============================================================================
  // HELPER FUNCTIONS
  // ============================================================================

  // const patchAssistantMsg = (conversations, convId, msgId, updates) => {
  //   return conversations.map(conv => {
  //     if (conv.id !== convId) return conv;
  //     return {
  //       ...conv,
  //       messages: conv.messages.map(msg =>
  //         msg._mid === msgId ? { ...msg, ...updates } : msg
  //       )
  //     };
  //   });
  // };

  const readNdjson = async (response, onEvent) => {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.trim()) {
        try {
          const event = JSON.parse(line);
          onEvent(event);
        } catch (e) {
          console.error('Failed to parse NDJSON line:', line, e);
        }
      }
    }
  }
};
// const handleSend = useCallback(async () => {
//   if (!input.trim()) return;

//   const userMessage = { role: "user", content: input, timestamp: Date.now() };
//   const currentInput = input;
//   setInput("");
//   setIsLoading(true);
//   setSuggestions([]);

//   // 1) Add USER message
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), userMessage] }
//         : conv
//     )
//   );

//   // ✅ FIXED: Resolve sessionId with proper debugging
//   const storedSession = sessionStorage.getItem("db_session_id");
//   const sessionId = storedSession || sessionIdRef.current;

//   // ✅ Debug logging
//   console.log("🔍 Session ID Debug:", {
//     storedSession,
//     sessionIdRef: sessionIdRef.current,
//     finalSessionId: sessionId,
//     connectedDbDetails: connectedDbDetails?.session_id,
//     activeSource
//   });

//   // ✅ Validate session ID exists for database queries
//   if (activeSource === 'database' && !sessionId) {
//     console.error("❌ No session ID available for database query");
//     toast.error("No active database session. Please reconnect.");
//     setIsLoading(false);
//     return;
//   }

//   // ✅ Get user_id from localStorage
//   const user = JSON.parse(localStorage.getItem("user"));
//   const userId = user?.id || "default_user";

//   // 2) Decide endpoint + payload
//   let payload = { question: userMessage.content, session_id: sessionId, user_id: userId };
//   let endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//   let useStream = false;

//   if (activeSource === 'file' && uploadedFilename) {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     const fileSessionId = uploadedFilename.split("_")[0];
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId, confirm_run: false };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = { question: userMessage.content, session_id: fileSessionId, user_id: userId };
//     }
//   } else if (activeSource === 'pdf') {
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question: userMessage.content })
//     }).then(r => r.json());
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = { question: userMessage.content, session_id: sessionId, user_id: userId, confirm_run: false };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask/`;
//       useStream = false;
//       payload = { query: userMessage.content, session_id: sessionId, user_id: userId };
//     }
//   } else if (activeSource === 'database' && connectedDbDetails) {
//     // ✅ FIXED: Remove db_credentials - backend will use session data
//     const intent = await fetch(`${API_BASE_URL}/api/check_intent/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         question: currentInput,
//         db_schema: connectedDbDetails.database
//       })
//     }).then(r => r.json());
    
//     const yes = intent.answer.trim().toLowerCase().startsWith("yes");
    
//     if (yes) {
//       endpoint = `${API_BASE_URL}/api/ask_question_stream/`;
//       useStream = true;
//       payload = {
//         question: userMessage.content,
//         session_id: sessionId,
//         user_id: userId,
//         confirm_run: false
//         // ✅ REMOVED: db_credentials (backend retrieves from session)
//       };
//     } else {
//       endpoint = `${API_BASE_URL}/api/ask_qwen/`;
//       useStream = false;
//       payload = {
//         question: userMessage.content,
//         session_id: sessionId,
//         user_id: userId
//       };
//     }
//   }

//   // ✅ Log the final payload being sent
//   console.log("📤 Sending request:", {
//     endpoint,
//     payload: { ...payload, user_id: "***" }, // Hide user_id in logs
//     useStream
//   });

//   // 3) Pre-append a SKELETON assistant message
//   const assistantId = crypto.randomUUID();
//   const skeleton = {
//     _mid: assistantId,
//     role: "assistant",
//     content: "Generating SQL query...",
//     timestamp: Date.now(),
//     rows: [],
//     summary: "",
//     recommendation: "",
//     chart_config: null,
//     session_id: sessionId,
//     question: userMessage.content,
//     answer: "",
//     feedbackSubmitted: false
//   };
//   setConversationsData(prev =>
//     prev.map(conv =>
//       conv.id === activeConversationId
//         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), skeleton] }
//         : conv
//     )
//   );

//   try {
//     if (useStream) {
//       const resp = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Accept": "application/x-ndjson"
//         },
//         body: JSON.stringify(payload)
//       });
      
//       if (!resp.ok) {
//         const errorText = await resp.text();
//         console.error("❌ Server error:", resp.status, errorText);
//         throw new Error(`HTTP ${resp.status}: ${errorText}`);
//       }

//       await readNdjson(resp, (evt) => {
//         // ... your existing event handlers ...
//         switch (evt.event) {
//           case "rag_debug":
//             console.log("🔎 [RAG DEBUG] Matches:", evt.matches);
//             break;

//           case "phase":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: evt.message || "Working…"
//               })
//             );
//             break;

//           case "sql_generated":
//             console.log("📝 SQL Generated, showing popup...");
//             setPendingSqlConfirmation({
//               assistantId,
//               sql: evt.sql,
//               explanation: evt.explanation || "",
//               question: userMessage.content,
//               sessionId,
//               userId,
//               endpoint,
//               payload: { ...payload, confirm_run: true }
//             });
//             setShowSqlModal(true);
//             setIsLoading(false);
            
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: "SQL query generated. Awaiting your approval...",
//                 sql: evt.sql
//               })
//             );
//             break;

//           case "rows_preview":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 rows: evt.rows || [],
//                 row_count: evt.row_count ?? (evt.rows?.length || 0),
//                 content: "Query executed successfully."
//               })
//             );
//             break;

//           case "final":
//             const p = evt.payload || {};
//             if (p.session_id && p.session_id !== sessionIdRef.current) {
//               console.log("🔄 Updating session_id from backend:", p.session_id);
//               sessionIdRef.current = p.session_id;
//               sessionStorage.setItem("db_session_id", p.session_id);
//             }

//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: p.answer || "",
//                 answer: p.answer || "",
//                 rows: Array.isArray(p.rows) ? p.rows : [],
//                 row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
//                 summary: p.summary ?? "",
//                 recommendation: p.recommendation ?? "",
//                 chart_config: p.chart_config ?? null,
//                 sql: p.query_used || "",
//                 response_time: p.response_time || "",
//                 conversational_opener: p.conversational_opener || ""
//               })
//             );
//             break;
            
//           // ... rest of your event cases ...
//         }
//       });
//     } else {
//       // Non-streaming request
//       const response = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload)
//       });
      
//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error("❌ Server error:", response.status, errorText);
//         throw new Error(`HTTP ${response.status}`);
//       }
      
//       const data = await response.json();

//       setConversationsData(prev =>
//         patchAssistantMsg(prev, activeConversationId, assistantId, {
//           content: data.answer || "No response generated.",
//           answer: data.answer || "No response generated.",
//           chart_config: data.chart_config,
//           summary: data.summary || null,
//           rows: data.rows || [],
//           recommendation: data.recommendation || null,
//           session_id: sessionId,
//           query_used: data.query_used || null,
//           sql: data.query_used ?? "",
//           response_time: data.response_time ?? ""
//         })
//       );
//     }
//   } catch (err) {
//     console.error("❌ Backend error:", err);
//     toast.error(`Error: ${err.message}`);
//     setConversationsData(prev =>
//       patchAssistantMsg(prev, activeConversationId, assistantId, {
//         content: `Sorry — something went wrong: ${err.message}`,
//         summary: "",
//         rows: []
//       })
//     );
//   } finally {
//     if (!showSqlModal) {
//       setIsLoading(false);
//     }
//   }
// }, [input, activeConversationId, connectedDbDetails, uploadedFilename, setConversationsData, activeSource, showSqlModal]);


// // ✅ NEW: Function to handle SQL confirmation
// const handleSqlConfirmation = async (approve) => {
//   if (!pendingSqlConfirmation) return;

//   const { assistantId, sql, question, endpoint, payload } = pendingSqlConfirmation;

//   setShowSqlModal(false);

//   if (!approve) {
//     // User rejected - regenerate SQL
//     setConversationsData(prev =>
//       patchAssistantMsg(prev, activeConversationId, assistantId, {
//         content: "❌ Query rejected. Regenerating SQL..."
//       })
//     );
    
//     setPendingSqlConfirmation(null);
//     setIsLoading(true);
    
//     // ✅ Create a new request payload with regenerate flag
//     const regeneratePayload = {
//       ...payload,
//       confirm_run: false,
//       regenerate: true // ✅ Add flag to tell backend to regenerate
//     };
    
//     try {
//       const resp = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           "Accept": "application/x-ndjson"
//         },
//         body: JSON.stringify(regeneratePayload)
//       });

//       if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

//       await readNdjson(resp, (evt) => {
//         switch (evt.event) {
//           case "phase":
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: evt.message || "Regenerating SQL..."
//               })
//             );
//             break;

//           case "sql_generated":
//             console.log("📝 New SQL Generated after rejection");
//             setPendingSqlConfirmation({
//               assistantId,
//               sql: evt.sql,
//               explanation: evt.explanation || "",
//               question: question,
//               sessionId: payload.session_id,
//               userId: payload.user_id,
//               endpoint,
//               payload: { ...payload, confirm_run: true }
//             });
//             setShowSqlModal(true);
//             setIsLoading(false);
            
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: "New SQL query generated. Please review...",
//                 sql: evt.sql
//               })
//             );
//             break;

//           case "error":
//             console.error("❌ SQL generation error:", evt.message);
//             setConversationsData(prev =>
//               patchAssistantMsg(prev, activeConversationId, assistantId, {
//                 content: `❌ ${evt.message || "Failed to regenerate SQL"}`
//               })
//             );
//             setIsLoading(false);
//             break;
//         }
//       });
//     } catch (err) {
//       console.error("❌ Regeneration failed:", err);
//       setConversationsData(prev =>
//         patchAssistantMsg(prev, activeConversationId, assistantId, {
//           content: "❌ Failed to regenerate SQL. Please try again."
//         })
//       );
//       setIsLoading(false);
//     }
//     return;
//   }

//   // User approved - execute SQL
//   setIsLoading(true);
//   setConversationsData(prev =>
//     patchAssistantMsg(prev, activeConversationId, assistantId, {
//       content: "✅ Executing approved query...",
//       sql: sql
//     })
//   );

//   try {
//     const resp = await fetch(endpoint, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Accept": "application/x-ndjson"
//       },
//       body: JSON.stringify(payload)
//     });

//     if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

//     await readNdjson(resp, (evt) => {
//       switch (evt.event) {
//         case "phase":
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               content: evt.message || "Processing…"
//             })
//           );
//           break;

//         case "error":
//           console.error("❌ Query execution failed:", evt.message);
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               content: `❌ ${evt.message}\n\n${evt.suggestion || "Please try regenerating the query."}`,
//               sql: evt.sql || sql,
//               execution_error: true
//             })
//           );
//           setIsLoading(false);
          
//           // ✅ Show error modal with option to regenerate
//           setPendingSqlConfirmation({
//             assistantId,
//             sql: evt.sql || sql,
//             explanation: `Previous execution failed: ${evt.message}`,
//             question: question,
//             sessionId: payload.session_id,
//             userId: payload.user_id,
//             endpoint,
//             payload: { ...payload, confirm_run: false },
//             hasError: true
//           });
//           setShowSqlModal(true);
//           break;

//         case "rows_preview":
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               rows: evt.rows || [],
//               row_count: evt.row_count ?? (evt.rows?.length || 0)
//             })
//           );
//           break;

//         case "insights":
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               insights: evt.list || []
//             })
//           );
//           break;

//         case "recommendations":
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               recommendation: evt.list?.join("\n") || ""
//             })
//           );
//           break;

//         case "narrative":
//           const n = evt.obj || {};
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               narrative: {
//                 opener: n.opener || "",
//                 insights: n.insights || [],
//                 recommendations: n.recommendations || [],
//                 next_step: n.next_step || ""
//               }
//             })
//           );
//           break;

//         case "chart_config":
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               chart_config: evt.config || null
//             })
//           );
//           break;

//         case "final":
//           const p = evt.payload || {};
//           setConversationsData(prev =>
//             patchAssistantMsg(prev, activeConversationId, assistantId, {
//               content: p.answer || "",
//               answer: p.answer || "",
//               rows: Array.isArray(p.rows) ? p.rows : [],
//               row_count: p.row_count ?? (Array.isArray(p.rows) ? p.rows.length : 0),
//               summary: p.summary ?? "",
//               recommendation: p.recommendation ?? "",
//               chart_config: p.chart_config ?? null,
//               sql: p.query_used || sql,
//               response_time: p.response_time || "",
//               conversational_opener: p.conversational_opener || ""
//             })
//           );
//           break;
//       }
//     });
//   } catch (err) {
//     console.error("❌ SQL execution error:", err);
//     setConversationsData(prev =>
//       patchAssistantMsg(prev, activeConversationId, assistantId, {
//         content: "❌ SQL execution failed. Please try again."
//       })
//     );
//   } finally {
//     setIsLoading(false);
//     setPendingSqlConfirmation(null);
//   }
// };
// Add this function in your component
const handleCopySql = async (sqlText) => {
  try {
    await navigator.clipboard.writeText(sqlText);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};

// ✅ NEW: SQL Confirmation Modal Component
// ✅ NEW: SQL Confirmation Modal Component
const SqlConfirmationModal1211 = () => {
  if (!showSqlModal || !pendingSqlConfirmation) return null;

  const hasError = pendingSqlConfirmation.hasError || false;

  // ✅ Local state for custom close confirmation popup
  const [showCloseConfirm, setShowCloseConfirm] = React.useState(false);

  // ✅ Handle actual close confirmation
  const handleCloseConfirmed = () => {
    setShowSqlModal(false);
    setPendingSqlConfirmation(null);
    setShowCloseConfirm(false);
    console.log("❌ Modal closed by user. Ready for new question.");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col relative">

        {/* Header */}
        <div
          className={`relative px-6 py-4 flex items-center justify-between ${
            hasError
              ? "bg-gradient-to-r from-red-600 to-orange-500"
              : "bg-gradient-to-r from-blue-600 to-cyan-500"
          } rounded-t-2xl shadow-md`}
        >
      {/* ✅ LEFT SIDE: Title */}
      <div className="flex items-center gap-3">
        <span className="text-3xl">{hasError ? "⚠️" : "🔍"}</span>
        <div>
          <h2 className="text-xl font-bold text-white drop-shadow-md">
            {hasError ? "Query Execution Failed" : "Review Generated SQL"}
          </h2>
          <p className="text-blue-100 text-sm">
            {hasError
              ? "The SQL query failed. Please review and regenerate."
              : "Please review the query before execution"}
          </p>
        </div>
      </div>

      {/* ✅ RIGHT SIDE: Close Button */}
      <button
        onClick={() => setShowCloseConfirm(true)}
        className="absolute top-3 right-4 text-white/90 hover:text-white 
                  hover:scale-110 transition-transform focus:outline-none"
        title="Close"
      >
        <div
  className="w-8 h-8 flex items-center justify-center rounded-full
             bg-red-500/20 hover:bg-red-500 active:bg-red-600
             shadow-sm transition-all"
>
  ✕
</div>

      </button>
      </div>
      {/* <button
        onClick={() => setShowCloseConfirm(true)}
        className="absolute top-3 right-4 text-white/90 hover:text-white 
                  hover:scale-110 transition-transform focus:outline-none"
        title="Close"
      >
        <div
          className="w-8 h-8 flex items-center justify-center rounded-full
                    hover:bg-red/20 active:bg-white/30 shadow-sm"
        >
          ✕
        </div>
      </button>
    </div> */}


        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Question */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <span>💬</span> Your Question
            </h3>
            <p className="text-gray-700">{pendingSqlConfirmation.question}</p>
          </div>

          {/* SQL Query */}
          <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
            <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
              <span className="text-green-400 font-mono text-sm font-semibold">
                {hasError ? "Failed SQL Query" : "Generated SQL Query"}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(pendingSqlConfirmation.sql);
                  const toast = document.createElement("div");
                  toast.innerHTML = "✅ SQL copied!";
                  toast.style.cssText =
                    "position:fixed;top:20px;right:20px;background:#28a745;color:white;padding:10px 20px;border-radius:8px;z-index:10001;";
                  document.body.appendChild(toast);
                  setTimeout(() => document.body.removeChild(toast), 2000);
                }}
                className="text-gray-400 hover:text-white text-xs flex items-center gap-1"
              >
                📋 Copy
              </button>
            </div>
            <pre className="bg-gray-900 text-green-300 p-4 overflow-x-auto text-sm font-mono whitespace-pre-wrap">
{pendingSqlConfirmation.sql}
            </pre>
          </div>

          {/* Explanation or Error */}
          {pendingSqlConfirmation.explanation && (
            <div
              className={`border-l-4 p-4 rounded-lg ${
                hasError
                  ? "bg-red-50 border-red-500"
                  : "bg-green-50 border-green-500"
              }`}
            >
              <h3
                className={`font-semibold mb-2 flex items-center gap-2 ${
                  hasError ? "text-red-900" : "text-green-900"
                }`}
              >
                <span>{hasError ? "❌" : "📝"}</span>
                {hasError ? "Error Details" : "Query Explanation"}
              </h3>
              <p className="text-gray-700 text-sm">
                {pendingSqlConfirmation.explanation}
              </p>
            </div>
          )}

          {/* Warning */}
          <div
            className={`border-l-4 p-4 rounded-lg ${
              hasError
                ? "bg-orange-50 border-orange-500"
                : "bg-yellow-50 border-yellow-500"
            }`}
          >
            <h3
              className={`font-semibold mb-2 flex items-center gap-2 ${
                hasError ? "text-orange-900" : "text-yellow-900"
              }`}
            >
              <span>⚠️</span> {hasError ? "Action Required" : "Important"}
            </h3>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              {hasError ? (
                <>
                  <li>The query failed due to an error in the SQL</li>
                  <li>
                    Click "Regenerate Query" to generate a corrected version
                  </li>
                  <li>Review the error details above for more information</li>
                </>
              ) : (
                <>
                  <li>
                    Please verify the SQL query is correct before executing
                  </li>
                  <li>After execution, the system will automatically revalidate the query for consistency and return the results</li>
                  <li>Click "Execute Query" to run this query on your database</li>
                  <li>Click "Regenerate" to generate a different query</li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 px-6 py-4 flex items-center justify-end gap-3 border-t">
          {!hasError && (
            <button
              onClick={() => handleSqlConfirmation(false)}
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition shadow-md flex items-center gap-2"
            >
              <span>🔄</span> Regenerate Query
            </button>
          )}
          <button
            onClick={() =>
              hasError
                ? handleSqlConfirmation(false)
                : handleSqlConfirmation(true)
            }
            className={`px-6 py-3 rounded-lg font-semibold transition shadow-md flex items-center gap-2 ${
              hasError
                ? "bg-orange-500 text-white hover:bg-orange-600"
                : "bg-green-500 text-white hover:bg-green-600"
            }`}
          >
            <span>{hasError ? "🔄" : "✅"}</span>
            {hasError ? "Regenerate Query" : "Execute Query"}
          </button>
        </div>
      </div>

      {/* ✅ Custom Tailwind Confirmation Popup */}
      {showCloseConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60]">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Are you sure you want to close this progress?
            </h2>
            <p className="text-gray-600 mb-6">
              If you close, the current query review will be cancelled and you can
              start a new question.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleCloseConfirmed}
                className="px-5 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
              >
                Yes, Close
              </button>
              <button
                onClick={() => setShowCloseConfirm(false)}
                className="px-5 py-2 bg-gray-300 text-gray-800 rounded-lg font-semibold hover:bg-gray-400 transition"
              >
                No, Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


// ✅ NEW: SQL Confirmation Modal Component
const SqlConfirmationModal3110 = () => {
  if (!showSqlModal || !pendingSqlConfirmation) return null;

  const hasError = pendingSqlConfirmation.hasError || false;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className={`px-6 py-4 flex items-center justify-between ${
          hasError 
            ? 'bg-gradient-to-r from-red-600 to-orange-500' 
            : 'bg-gradient-to-r from-blue-600 to-cyan-500'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{hasError ? '⚠️' : '🔍'}</span>
            <div>
              <h2 className="text-xl font-bold text-white">
                {hasError ? 'Query Execution Failed' : 'Review Generated SQL'}
              </h2>
              <p className="text-blue-100 text-sm">
                {hasError 
                  ? 'The SQL query failed. Please review and regenerate.' 
                  : 'Please review the query before execution'}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {/* Question */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
              <span>💬</span> Your Question
            </h3>
            <p className="text-gray-700">{pendingSqlConfirmation.question}</p>
          </div>

          {/* SQL Query */}
          <div className="bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
            <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
              <span className="text-green-400 font-mono text-sm font-semibold">
                {hasError ? 'Failed SQL Query' : 'Generated SQL Query'}
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(pendingSqlConfirmation.sql);
                  const toast = document.createElement('div');
                  toast.innerHTML = '✅ SQL copied!';
                  toast.style.cssText = 'position:fixed;top:20px;right:20px;background:#28a745;color:white;padding:10px 20px;border-radius:8px;z-index:10001;';
                  document.body.appendChild(toast);
                  setTimeout(() => document.body.removeChild(toast), 2000);
                }}
                className="text-gray-400 hover:text-white text-xs flex items-center gap-1"
              >
                📋 Copy
              </button>
            </div>
            <pre className="bg-gray-900 text-green-300 p-4 overflow-x-auto text-sm font-mono whitespace-pre-wrap">
{pendingSqlConfirmation.sql}
            </pre>
          </div>

          {/* Explanation or Error */}
          {pendingSqlConfirmation.explanation && (
            <div className={`border-l-4 p-4 rounded-lg ${
              hasError 
                ? 'bg-red-50 border-red-500' 
                : 'bg-green-50 border-green-500'
            }`}>
              <h3 className={`font-semibold mb-2 flex items-center gap-2 ${
                hasError ? 'text-red-900' : 'text-green-900'
              }`}>
                <span>{hasError ? '❌' : '📝'}</span> 
                {hasError ? 'Error Details' : 'Query Explanation'}
              </h3>
              <p className="text-gray-700 text-sm">{pendingSqlConfirmation.explanation}</p>
            </div>
          )}

          {/* Warning */}
          <div className={`border-l-4 p-4 rounded-lg ${
            hasError 
              ? 'bg-orange-50 border-orange-500' 
              : 'bg-yellow-50 border-yellow-500'
          }`}>
            <h3 className={`font-semibold mb-2 flex items-center gap-2 ${
              hasError ? 'text-orange-900' : 'text-yellow-900'
            }`}>
              <span>⚠️</span> {hasError ? 'Action Required' : 'Important'}
            </h3>
            <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
              {hasError ? (
                <>
                  <li>The query failed due to an error in the SQL</li>
                  <li>Click "Regenerate Query" to generate a corrected version</li>
                  <li>Review the error details above for more information</li>
                </>
              ) : (
                <>
                  <li>Please verify the SQL query is correct before executing</li>
                  <li>Click "Execute Query" to run this query on your database</li>
                  <li>Click "Regenerate" to generate a different query</li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-gray-50 px-6 py-4 flex items-center justify-end gap-3 border-t">
          {!hasError && (
            <button
              onClick={() => handleSqlConfirmation(false)}
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition shadow-md flex items-center gap-2"
            >
              <span>🔄</span> Regenerate Query
            </button>
          )}
          <button
            onClick={() => hasError ? handleSqlConfirmation(false) : handleSqlConfirmation(true)}
            className={`px-6 py-3 rounded-lg font-semibold transition shadow-md flex items-center gap-2 ${
              hasError
                ? 'bg-orange-500 text-white hover:bg-orange-600'
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            <span>{hasError ? '🔄' : '✅'}</span> 
            {hasError ? 'Regenerate Query' : 'Execute Query'}
          </button>
        </div>
      </div>
    </div>
  );
};


  // const handleSend = useCallback(async () => {
  //   if (!input.trim()) return;

  //   const userMessage = { role: "user", content: input, timestamp: Date.now() };
  //   setInput("");
  //   setIsLoading(true);
  //   setSuggestions([]); // Clear suggestions when sending a message

  //   let chart_base64 = null;
  //   if (chartRef.current?.getChartBase64) {
  //     try {
  //       chart_base64 = await chartRef.current.getChartBase64();
  //     } catch (err) {
  //       console.warn("⚠️ Failed to get chart base64:", err);
  //     }
  //   }

  //   setConversationsData(prev =>
  //     prev.map(conv =>
  //       conv.id === activeConversationId
  //         ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), userMessage] }
  //         : conv
  //     )
  //   );

  //   let payload = { question: userMessage.content, session_id: sessionIdRef.current };
  //   let endpoint = "http://localhost:9000/api/ask_qwen/";

  //   // ==================== Handle FILE (Excel) ====================
  //   if (activeSource === 'file' && uploadedFilename) {
  //     const intentResponse = await fetch("http://localhost:9000/api/check_intent/", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         question: userMessage.content
  //       })
  //     });
  //     const intentData = await intentResponse.json();
  //     const isFileDataQuestion = intentData.answer.trim().toLowerCase().startsWith("yes");

  //     if (isFileDataQuestion) {
  //       endpoint = "http://localhost:9000/api/ask_question/";
  //       payload = {
  //         question: userMessage.content,
  //         session_id: uploadedFilename.split("_")[0]
  //       };
  //     } else {
  //       payload.session_id = uploadedFilename.split("_")[0];
  //       endpoint = "http://localhost:9000/api/ask_qwen/";
  //     }
  //   }

  //   // ==================== Handle PDF ====================
  //   else if (activeSource === 'pdf') {
  //     const intentResponse = await fetch("http://localhost:9000/api/check_intent/", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         question: userMessage.content
  //       })
  //     });
  //     const intentData = await intentResponse.json();
  //     const isPdfDataQuestion = intentData.answer.trim().toLowerCase().startsWith("yes");

  //     if (isPdfDataQuestion) {
  //       endpoint = "http://localhost:9000/api/ask_question/";
  //       payload = {
  //         question: userMessage.content,
  //         session_id: sessionIdRef.current
  //       };
  //     } else {
  //       endpoint = "http://localhost:9000/api/ask/";
  //       payload = { query: userMessage.content, session_id: sessionIdRef.current };
  //     }
  //   }

  //   // ==================== Handle DATABASE ====================
  //   else if (activeSource === 'database' && connectedDbDetails) {
  //     const intentResponse = await fetch("http://localhost:9000/api/check_intent/", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         question: input,
  //         db_schema: connectedDbDetails.database
  //       })
  //     });
  //     const intentData = await intentResponse.json();
  //     const isDbQuestion = intentData.answer.trim().toLowerCase().startsWith("yes");

  //     if (isDbQuestion) {
  //       endpoint = "http://localhost:9000/api/ask_question/";
  //       payload = {
  //         question: userMessage.content,
  //         session_id: connectedDbDetails.session_id,
  //         user_id: "test_user_001",
  //         db_credentials: {
  //           host: connectedDbDetails.host,
  //           port: connectedDbDetails.port,
  //           database: connectedDbDetails.database,
  //           user: connectedDbDetails.user,
  //           password: connectedDbDetails.password
  //         }
  //       };
  //     } else {
  //       endpoint = "http://localhost:9000/api/ask_qwen/";
  //       payload = { question: userMessage.content, session_id: sessionIdRef.current };
  //     }
  //   }

  //   try {
  //     const response = await fetch(endpoint, {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(payload)
  //     });
  //     const data = await response.json();

  //      if (import.meta.env.DEV && data.query_used) {
  //           console.groupCollapsed("SQL debug");
  //           console.log("Session:", sessionIdRef.current);
  //           console.log("SQL:", data.query_used);
  //           console.log("Row count:", data.row_count);
  //           console.log("Response time:", data.response_time);
  //           console.groupEnd();
  //         }

  //     const aiMessage = {
  //       role: "assistant",
  //       content: data.answer || "No response generated.",
  //       timestamp: Date.now(),
  //       chart_config: data.chart_config,
  //       summary: data.summary || null,  // ✅ Add this line
  //       // chart: data.has_chart ? data.chart : null,
  //       rows: data.rows || [],
  //       recommendation: data.recommendation || null,
  //       session_id: sessionIdRef.current,          // ✅ store session_id
  //       query_used: data.query_used || null,
  //       question: userMessage.content,       // ✅ Save user input as original question
  //       answer: data.answer || "No response generated." ,
  //       feedbackSubmitted: false,
  //       chart_base64: chart_base64 || null, // if your chart was stored as base64  // ✅ Store assistant answer
  //     };
  //     console.log("LLM Answer:", data.answer);


  //     setConversationsData(prev =>
  //       prev.map(conv =>
  //         conv.id === activeConversationId
  //           ? { ...conv, messages: [...conv.messages.filter(m => !m.initial), aiMessage] }
  //           : conv
  //       )
  //     );
  //   } catch (err) {
  //     console.error("Error communicating with backend:", err);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // }, [input, activeConversationId, connectedDbDetails, uploadedFilename, setConversationsData, activeSource]);

  const renderChart = (chartConfig) => {
    if (!chartConfig || !chartConfig.series) return null;
    const options = {
      ...chartConfig,
      credits: { enabled: false },
      plotOptions: {
        pie: {
          allowPointSelect: true,
          cursor: "pointer",
          dataLabels: { enabled: true, format: "<b>{point.name}</b>: {point.percentage:.1f} %" },
        },
      },
    };
    return <div className="mt-5"><HighchartsReact highcharts={Highcharts} options={options} /></div>;
  };

// ✅ Add this feedback handler function
// const handleFeedback = async (feedback, msg, setInput, handleSend, setFeedbackSubmitted) => {
//   try {
//     const res = await fetch(`${API_BASE_URL}/api/feedback/`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         feedback,
//         question: msg.question || msg.content,     // ✅ Use original user question
//         answer: msg.answer || msg.content,
//         sql: msg.query_used,
//         summary: msg.summary,
//         recommendation: msg.recommendation,
//         session_id: msg.session_id,
//       })
//     });
//     const data = await res.json();

//     if (feedback === 'no') {
//       setInput(msg.question || msg.content);      // ✅ Re-use original question
//       handleSend();
//     } else {
//       console.log('✅ Feedback stored');
//     }

//     if (setFeedbackSubmitted) {
//       setFeedbackSubmitted(true);                 // ✅ Mark feedback as submitted
//     }
//   } catch (err) {
//     console.error('❌ Feedback failed:', err);
//   }
// };
/**
 * Complete Feedback Handler with Corpus Storage Integration
 * ✅ Stores positive feedback (thumbs up) in corpus
 * ✅ Skips negative feedback (thumbs down)
 * ✅ Handles both general Q&A and SQL-based queries
 * ✅ Sends all necessary data for corpus storage
 */
// Add this function in your ChatPage component, before the return statement
// Add this inside ChatPage component, before the return statement
const handleFeedback = async (feedback, msg, setInput, handleSend, setFeedbackSubmitted) => {
    try {
      // Determine if this is a general question or SQL-based
      const isGeneral =
        msg.is_general || 
        msg.source === "ask_qwen" || 
        (!msg.sql && !msg.query_used && !msg.summary && !msg.recommendation);

      // ✅ Prepare comprehensive feedback payload
      const feedbackPayload = {
        feedback,                                              // 'yes' or 'no'
        question: msg.question || msg.content,                 // Original user question
        answer: msg.answer || msg.content,                     // Answer text
        sql: msg.query_used || msg.sql || "",                  // SQL query (if any)
        summary: msg.summary || "",                            // Summary text
        recommendation: msg.recommendation || "",              // Recommendation text
        narrative: msg.narrative || null,                      // Narrative object
        chart_config: msg.chart_config || null,                // Chart configuration
        rows: msg.rows || [],                                  // Query results
        row_count: msg.row_count || (msg.rows ? msg.rows.length : 0),
        session_id: msg.session_id,                            // Session ID
        is_general: isGeneral,                                 // General Q&A flag
        source: msg.source || "",                              // Source (ask_qwen, etc.)
        
        // ✅ CRITICAL: Flag to indicate corpus storage
        store_in_corpus: feedback === 'yes' && !isGeneral && !!(msg.query_used || msg.sql)
      };

      console.log("📤 Sending feedback:", {
        feedback,
        is_general: isGeneral,
        store_in_corpus: feedbackPayload.store_in_corpus,
        question: feedbackPayload.question,
        has_sql: !!(msg.query_used || msg.sql),
        has_rows: feedbackPayload.rows.length > 0
      });

      // Send to backend
      const res = await fetch(`${API_BASE_URL}/api/feedback/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackPayload)
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("❌ Feedback API error:", errorText);
        throw new Error(`Feedback failed: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      console.log("✅ Feedback response:", data);

      // Show success message to user if stored in corpus
      if (feedback === 'yes' && data.corpus_stored) {
        console.log("✅ Answer stored in corpus for future reuse");
        console.log(`   Corpus ID: ${data.corpus_id}`);
        
        showToast("✅ Answer saved to knowledge base!", "success");
      }

      // Handle thumbs down - allow user to rephrase
      if (feedback === 'no') {
        console.log("⏭️ Thumbs down - loading question for rephrasing");
        setInput(msg.question || msg.content);
        // Don't auto-send, let user edit first
      }

      // Mark feedback as submitted
      if (setFeedbackSubmitted) {
        setFeedbackSubmitted(true);
      }

      return data;

    } catch (err) {
      console.error('❌ Feedback submission failed:', err);
      showToast("❌ Failed to submit feedback. Please try again.", "error");
      throw err;
    }
  };


  const showToast = (message, type = "success") => {
    const toast = document.createElement("div");
    toast.innerHTML = message;
    
    const bgColor = type === "success" 
      ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
      : "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)";
    
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${bgColor};
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      z-index: 10001;
      font-weight: 500;
      animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = "slideOut 0.3s ease-out";
      setTimeout(() => {
        if (document.body.contains(toast)) {
          document.body.removeChild(toast);
        }
      }, 300);
    }, 3000);
  };

  // Add CSS animations once
  useEffect(() => {
    if (!document.getElementById('toast-animations')) {
      const style = document.createElement('style');
      style.id = 'toast-animations';
      style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(400px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(400px); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);


const handleFeedbackss = async (feedback, msg, setInput, handleSend, setFeedbackSubmitted) => {
  try {
    const isGeneral =
      msg.is_general || msg.source === "ask_qwen" || // ✅ explicit tag
      (!msg.sql && !msg.summary && !msg.recommendation); // ✅ fallback auto-detect

    const res = await fetch(`${API_BASE_URL}/api/feedback/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        feedback,
        question: msg.question || msg.content,   // ✅ Use original user question
        answer: msg.answer || msg.content,
        sql: msg.query_used,
        summary: msg.summary,
        recommendation: msg.recommendation,
        session_id: msg.session_id,
        is_general: isGeneral, 
        // sql: p.sql || p.query_used || "",   // 👈 ADD THIS                  // ✅ send general flag
        source: msg.source || ""                 // optional: track ask_qwen
      })
    });

    const data = await res.json();
    console.log("📩 Feedback stored:", data);

    if (feedback === 'no') {
      setInput(msg.question || msg.content);
      handleSend();
    }

    if (setFeedbackSubmitted) {
      setFeedbackSubmitted(true);
    }
  } catch (err) {
    console.error('❌ Feedback failed:', err);
  }
};

// const downloadResponseReport = async (msg) => {
//   try {
//     const response = await fetch(`${API_BASE_URL}/api/generate_response_report/`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         question: msg.question,
//         answer: msg.answer,
//         summary: msg.summary,
//         recommendation: msg.recommendation,
//         chart_config: msg.chart_config,
//         chart_base64: msg.chart_base64 || null,
//         rows: msg.rows,
//       }),
//     });

//     if (!response.ok) {
//       const error = await response.json();
//       throw new Error(error.error || "Report generation failed");
//     }

//     const blob = await response.blob();
//     const url = window.URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url;
//     link.setAttribute("download", "Response_Report.pdf");
//     document.body.appendChild(link);
//     link.click();
//     link.remove();
//     window.URL.revokeObjectURL(url);
//   } catch (err) {
//     console.error("Error downloading report:", err);
//     alert("Failed to download report.");
//   }
// };


// Enhanced chart capture that works reliably with Highcharts
const captureChartAsBase64 = async (chartRef) => {
  console.log("📊 Attempting to capture chart...", chartRef);
  
  return new Promise((resolve, reject) => {
    try {
      // Method 1: Try Highcharts native export
      const chart = chartRef?.current?.chart || chartRef?.chart;
      
      if (chart && typeof chart.getSVG === 'function') {
        console.log("✅ Using Highcharts getSVG method");
        
        try {
          // Get SVG with proper dimensions
          const svgString = chart.getSVG({
            exporting: {
              sourceWidth: 800,
              sourceHeight: 600
            }
          });
          
          // Convert SVG to Canvas
          const canvas = document.createElement('canvas');
          canvas.width = 800;
          canvas.height = 600;
          const ctx = canvas.getContext('2d');
          
          // Create image from SVG
          const img = new Image();
          const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(svgBlob);
          
          img.onload = () => {
            // Fill white background
            ctx.fillStyle = 'white';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw image
            ctx.drawImage(img, 0, 0, 800, 600);
            
            // Get base64
            const base64 = canvas.toDataURL('image/png', 1.0);
            URL.revokeObjectURL(url);
            
            console.log("✅ Chart captured successfully via getSVG");
            resolve(base64);
          };
          
          img.onerror = (err) => {
            console.warn("⚠️ SVG to image conversion failed:", err);
            URL.revokeObjectURL(url);
            reject(new Error("SVG conversion failed"));
          };
          
          img.src = url;
          return;
          
        } catch (svgError) {
          console.warn("⚠️ getSVG method failed:", svgError);
        }
      }
      
      // Method 2: Try exportChart (Highcharts built-in export)
      if (chart && typeof chart.exportChart === 'function') {
        console.log("✅ Using Highcharts exportChart method");
        
        // Create a temporary canvas to capture the export
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 800;
        tempCanvas.height = 600;
        
        chart.exportChart({
          type: 'image/png',
          width: 800,
          height: 600,
          filename: 'chart'
        }, {
          chart: {
            backgroundColor: '#ffffff'
          }
        });
        
        // Note: exportChart triggers download, so we fall through to Method 3
      }
      
      // Method 3: DOM-based capture
      console.log("✅ Using DOM-based SVG capture");
      const chartContainer = chartRef?.current?.container || chartRef?.current || chartRef;
      
      if (!chartContainer) {
        reject(new Error("No chart container found"));
        return;
      }
      
      const svgElement = chartContainer.querySelector('svg');
      
      if (!svgElement) {
        reject(new Error("No SVG element found"));
        return;
      }
      
      // Clone SVG to avoid modifying original
      const clonedSvg = svgElement.cloneNode(true);
      const bbox = svgElement.getBoundingClientRect();
      const width = bbox.width || 800;
      const height = bbox.height || 600;
      
      clonedSvg.setAttribute('width', width);
      clonedSvg.setAttribute('height', height);
      clonedSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      
      // Serialize SVG
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(clonedSvg);
      
      // Convert to image
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      
      const img = new Image();
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      
      img.onload = () => {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        
        const base64 = canvas.toDataURL('image/png', 1.0);
        URL.revokeObjectURL(url);
        
        console.log("✅ Chart captured successfully via DOM");
        resolve(base64);
      };
      
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        console.error("❌ DOM capture failed:", err);
        reject(new Error("DOM capture failed"));
      };
      
      img.src = url;
      
    } catch (error) {
      console.error("❌ All chart capture methods failed:", error);
      reject(error);
    }
  });
};


// Updated downloadResponseReport with proper chart handling
const downloadResponseReport = async (msg, chartRef = null) => {
  const loadingToast = document.createElement('div');
  loadingToast.innerHTML = '📄 Generating PDF report...';
  loadingToast.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #007bff;
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 10000;
    font-family: Arial, sans-serif;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  `;
  document.body.appendChild(loadingToast);

  try {
    // Capture chart if reference provided
    if (chartRef) {
      try {
        loadingToast.innerHTML = '📊 Capturing chart...';
        const chartBase64 = await captureChartAsBase64(chartRef);
        msg.chart_base64 = chartBase64;
        console.log("✅ Chart captured for PDF");
      } catch (chartError) {
        console.warn("⚠️ Chart capture failed, continuing without chart:", chartError);
        msg.chart_base64 = null;
      }
    }
    
    loadingToast.innerHTML = '📄 Generating PDF...';
    
    // Prepare payload with all available data
    const payload = {
      question: msg.question || "Analysis Request",
      answer: msg.answer || msg.response || "",
      summary: msg.summary || "",
      recommendation: msg.recommendation || "",
      chart_config: msg.chart_config || null,
      sql: msg.sql || msg.query_used || "",
      chart_base64: msg.chart_base64 || null,
      rows: msg.rows || msg.data || [],
      narrative: msg.narrative || {},
      conversational_opener: msg.conversational_opener || "",
      insights: msg.narrative?.insights || [],
    };

    // Validate payload
    if (!payload.question && !payload.answer && !payload.summary) {
      throw new Error("No content available to generate report");
    }

    // Make API request
    const response = await fetch(`${API_BASE_URL}/api/generate_response_report/`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/pdf"
      },
      body: JSON.stringify(payload),
    });

    document.body.removeChild(loadingToast);

    if (!response.ok) {
      let errorMessage = "Report generation failed";
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorMessage;
      } catch (e) {
        errorMessage = `Server error: ${response.status} ${response.statusText}`;
      }
      throw new Error(errorMessage);
    }

    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/pdf')) {
      throw new Error("Invalid response format. Expected PDF file.");
    }

    const blob = await response.blob();
    if (blob.size === 0) {
      throw new Error("Generated PDF is empty");
    }

    // Download file
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    
    const now = new Date();
    const timestamp = now.toISOString().slice(0, 19).replace(/[:-]/g, '');
    const filename = `Analysis_Report_${timestamp}.pdf`;
    
    link.setAttribute("download", filename);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    
    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 100);

    // Success message
    const successToast = document.createElement('div');
    successToast.innerHTML = '✅ Report downloaded successfully!';
    successToast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #28a745;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 10000;
      font-family: Arial, sans-serif;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    document.body.appendChild(successToast);
    
    setTimeout(() => {
      if (document.body.contains(successToast)) {
        document.body.removeChild(successToast);
      }
    }, 3000);

  } catch (err) {
    if (document.body.contains(loadingToast)) {
      document.body.removeChild(loadingToast);
    }

    console.error("Error downloading report:", err);
    
    const errorToast = document.createElement('div');
    errorToast.innerHTML = `❌ ${err.message}`;
    errorToast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #dc3545;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 10000;
      font-family: Arial, sans-serif;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      max-width: 400px;
      word-wrap: break-word;
    `;
    document.body.appendChild(errorToast);
    
    setTimeout(() => {
      if (document.body.contains(errorToast)) {
        document.body.removeChild(errorToast);
      }
    }, 5000);
  }
};
// const downloadResponseReport = async (msg) => {
//   // Show loading indicator
//   const loadingToast = document.createElement('div');
//   loadingToast.innerHTML = '📄 Generating PDF report...';
//   loadingToast.style.cssText = `
//     position: fixed;
//     top: 20px;
//     right: 20px;
//     background: #007bff;
//     color: white;
//     padding: 12px 20px;
//     border-radius: 8px;
//     z-index: 10000;
//     font-family: Arial, sans-serif;
//     box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//   `;
//   document.body.appendChild(loadingToast);

//   try {
//     // Prepare the request payload
//     const payload = {
//       question: msg.question || "Analysis Request",
//       answer: msg.answer || msg.response || "",
//       summary: msg.summary || "",
//       recommendation: msg.recommendation || "",
//       chart_config: msg.chart_config || null,
//       // sql: data.query_used ?? "", 
//       sql: msg.sql || msg.query_used || "",  // ✅ FIXED LINE
//       // sql: p.sql || p.query_used || "",   // 👈 ADD THIS
//       chart_base64: msg.chart_base64 || null,
//       rows: msg.rows || msg.data || [],
//       insights: msg.narrative?.insights || [],
//     };

//     // Validate payload
//     if (!payload.question && !payload.answer && !payload.summary) {
//       throw new Error("No content available to generate report");
//     }

//     // Make API request
//     const response = await fetch(`${API_BASE_URL}/api/generate_response_report/`, {
//       method: "POST",
//       headers: { 
//         "Content-Type": "application/json",
//         "Accept": "application/pdf"
//       },
//       body: JSON.stringify(payload),
//     });

//     // Remove loading indicator
//     document.body.removeChild(loadingToast);

//     if (!response.ok) {
//       let errorMessage = "Report generation failed";
//       try {
//         const errorData = await response.json();
//         errorMessage = errorData.error || errorMessage;
//       } catch (e) {
//         errorMessage = `Server error: ${response.status} ${response.statusText}`;
//       }
//       throw new Error(errorMessage);
//     }

//     // Check if response is actually a PDF
//     const contentType = response.headers.get('content-type');
//     if (!contentType || !contentType.includes('application/pdf')) {
//       throw new Error("Invalid response format. Expected PDF file.");
//     }

//     // Handle the PDF blob
//     const blob = await response.blob();
//     if (blob.size === 0) {
//       throw new Error("Generated PDF is empty");
//     }

//     // Create download link
//     const url = window.URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url;
    
//     // Generate filename with timestamp
//     const now = new Date();
//     const timestamp = now.toISOString().slice(0, 19).replace(/[:-]/g, '');
//     const filename = `Analysis_Report_${timestamp}.pdf`;
    
//     link.setAttribute("download", filename);
//     link.style.display = 'none';
    
//     // Trigger download
//     document.body.appendChild(link);
//     link.click();
    
//     // Cleanup
//     setTimeout(() => {
//       document.body.removeChild(link);
//       window.URL.revokeObjectURL(url);
//     }, 100);

//     // Show success message
//     const successToast = document.createElement('div');
//     successToast.innerHTML = '✅ Report downloaded successfully!';
//     successToast.style.cssText = `
//       position: fixed;
//       top: 20px;
//       right: 20px;
//       background: #28a745;
//       color: white;
//       padding: 12px 20px;
//       border-radius: 8px;
//       z-index: 10000;
//       font-family: Arial, sans-serif;
//       box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//     `;
//     document.body.appendChild(successToast);
    
//     setTimeout(() => {
//       if (document.body.contains(successToast)) {
//         document.body.removeChild(successToast);
//       }
//     }, 3000);

//   } catch (err) {
//     // Remove loading indicator if still present
//     if (document.body.contains(loadingToast)) {
//       document.body.removeChild(loadingToast);
//     }

//     console.error("Error downloading report:", err);
    
//     // Show error message
//     const errorToast = document.createElement('div');
//     errorToast.innerHTML = `❌ ${err.message}`;
//     errorToast.style.cssText = `
//       position: fixed;
//       top: 20px;
//       right: 20px;
//       background: #dc3545;
//       color: white;
//       padding: 12px 20px;
//       border-radius: 8px;
//       z-index: 10000;
//       font-family: Arial, sans-serif;
//       box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//       max-width: 400px;
//       word-wrap: break-word;
//     `;
//     document.body.appendChild(errorToast);
    
//     setTimeout(() => {
//       if (document.body.contains(errorToast)) {
//         document.body.removeChild(errorToast);
//       }
//     }, 5000);
//   }
// };
// Updated downloadReportWithChart function with proper Highcharts support
const downloadReportWithChart = async (msg, chartRef) => {
  console.log("🔍 downloadReportWithChart called with:", { msg, chartRef });
  
  try {
    // Method 1: Try to get chart from Highcharts ref (most reliable for Highcharts)
    if (chartRef && chartRef.chart) {
      try {
        console.log("📊 Attempting Highcharts export...");
        
        // Use Highcharts' built-in export functionality
        const chartBase64 = chartRef.chart.getSVG({
          exporting: {
            sourceWidth: 800,
            sourceHeight: 600
          }
        });
        
        // Convert SVG to base64
        const svgBlob = new Blob([chartBase64], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);
        
        // Create image from SVG
        const img = new Image();
        img.onload = function() {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = 800;
          canvas.height = 600;
          
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, 800, 600);
          
          msg.chart_base64 = canvas.toDataURL('image/png', 0.8);
          URL.revokeObjectURL(svgUrl);
          
          console.log("✅ Chart captured via Highcharts getSVG");
          downloadResponseReport(msg);
        };
        
        img.onerror = function() {
          console.warn("⚠️ SVG to image conversion failed, trying alternative method");
          URL.revokeObjectURL(svgUrl);
          tryAlternativeCapture();
        };
        
        img.src = svgUrl;
        return;
        
      } catch (highchartsError) {
        console.warn("⚠️ Highcharts export failed:", highchartsError);
      }
    }
    
    // Method 2: Try alternative capture methods
    function tryAlternativeCapture() {
      try {
        // Try to find chart container
        let chartElement = null;
        
        // If chartRef is a React ref
        if (chartRef && chartRef.current) {
          chartElement = chartRef.current;
        } else if (chartRef) {
          chartElement = chartRef;
        }
        
        if (!chartElement) {
          console.warn("⚠️ No chart element found");
          downloadResponseReport(msg);
          return;
        }
        
        console.log("🔍 Chart element found:", chartElement);
        
        // Look for SVG or Canvas inside the chart container
        const svgElement = chartElement.querySelector('svg');
        const canvasElement = chartElement.querySelector('canvas');
        
        if (svgElement) {
          console.log("📊 Found SVG element, converting to image...");
          captureFromSVG(svgElement);
        } else if (canvasElement) {
          console.log("📊 Found Canvas element, capturing...");
          msg.chart_base64 = canvasElement.toDataURL('image/png', 0.8);
          console.log("✅ Chart captured from canvas");
          downloadResponseReport(msg);
        } else {
          console.warn("⚠️ No SVG or Canvas found in chart element");
          // Try html2canvas as fallback
          tryHtml2Canvas(chartElement);
        }
        
      } catch (error) {
        console.error("❌ Alternative capture failed:", error);
        downloadResponseReport(msg);
      }
    }
    
    // Helper function to capture from SVG
    function captureFromSVG(svgElement) {
      try {
        // Clone the SVG to avoid modifying the original
        const clonedSvg = svgElement.cloneNode(true);
        
        // Set explicit dimensions
        const rect = svgElement.getBoundingClientRect();
        const width = rect.width || 800;
        const height = rect.height || 600;
        
        clonedSvg.setAttribute('width', width);
        clonedSvg.setAttribute('height', height);
        
        // Serialize SVG
        const svgData = new XMLSerializer().serializeToString(clonedSvg);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);
        
        const img = new Image();
        img.onload = function() {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          canvas.width = width;
          canvas.height = height;
          
          // Fill with white background
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          // Draw the image
          ctx.drawImage(img, 0, 0, width, height);
          
          msg.chart_base64 = canvas.toDataURL('image/png', 0.8);
          URL.revokeObjectURL(svgUrl);
          
          console.log("✅ Chart captured from SVG");
          downloadResponseReport(msg);
        };
        
        img.onerror = function() {
          console.error("❌ SVG to image conversion failed");
          URL.revokeObjectURL(svgUrl);
          tryHtml2Canvas(svgElement.parentElement);
        };
        
        img.src = svgUrl;
        
      } catch (error) {
        console.error("❌ SVG capture failed:", error);
        downloadResponseReport(msg);
      }
    }
    
    // Fallback: Try html2canvas if available
    function tryHtml2Canvas(element) {
      if (typeof html2canvas !== 'undefined') {
        console.log("📊 Trying html2canvas fallback...");
        html2canvas(element, {
          backgroundColor: 'white',
          scale: 1,
          useCORS: true
        }).then(canvas => {
          msg.chart_base64 = canvas.toDataURL('image/png', 0.8);
          console.log("✅ Chart captured via html2canvas");
          downloadResponseReport(msg);
        }).catch(error => {
          console.error("❌ html2canvas failed:", error);
          downloadResponseReport(msg);
        });
      } else {
        console.warn("⚠️ html2canvas not available, proceeding without chart");
        downloadResponseReport(msg);
      }
    }
    
    // Start the capture process
    tryAlternativeCapture();
    
  } catch (error) {
    console.error("❌ Chart capture failed:", error);
    // Proceed without chart
    await downloadResponseReport(msg);
  }
};

// Enhanced version that works specifically with your ChartRenderer component
const downloadReportWithHighcharts = async (msg, chartRef) => {
  console.log("🔍 downloadReportWithHighcharts called");
  
  try {
    // Wait a moment for chart to be fully rendered
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Access the Highcharts instance through the ref
    const chart = chartRef?.current?.chart;
    
    if (chart && chart.getSVG) {
      console.log("📊 Using Highcharts native export");
      
      try {
        // Export chart as PNG using Highcharts
        chart.exportChart({
          type: 'image/png',
          width: 800,
          height: 600,
          backgroundColor: '#ffffff'
        }, {
          // This callback will be called with the image data
          callback: function(imageData) {
            if (imageData) {
              msg.chart_base64 = imageData;
              console.log("✅ Chart exported via Highcharts exportChart");
              downloadResponseReport(msg);
            } else {
              console.warn("⚠️ Highcharts export returned no data");
              fallbackCapture();
            }
          },
          error: function(error) {
            console.warn("⚠️ Highcharts export failed:", error);
            fallbackCapture();
          }
        });
        
        return; // Exit early if Highcharts export is attempted
        
      } catch (exportError) {
        console.warn("⚠️ Highcharts exportChart failed:", exportError);
      }
    }
    
    // Fallback function
    function fallbackCapture() {
      // Try the original method as fallback
      downloadReportWithChart(msg, chartRef);
    }
    
    fallbackCapture();
    
  } catch (error) {
    console.error("❌ Highcharts capture failed:", error);
    await downloadResponseReport(msg);
  }
};

// Updated button onClick handler for your React component
// Replace your current onClick handler with:
/*
onClick={() => {
  console.log("📄 Download button clicked", { chartRef: chartRef?.current });
  
  // Try Highcharts-specific method first, then fallback
  if (chartRef?.current?.chart) {
    downloadReportWithHighcharts(msg, chartRef);
  } else {
    downloadReportWithChart(msg, chartRef?.current);
  }
}}


  
*/
function cleanAssistantMessage(text) {
  return text?.split('<|header_end|>').pop()?.trim() || '';
}


  const containsMarkdownTable = (content) => /\|.*\|.*\n\|-.*-\|.*/.test(content);
  const showGreeting = messages.length === 1 && messages[0].initial;

  // Add state for managing active tabs for each message

  const setActiveTab = (messageIndex, tabName) => {
    setActiveTabs(prev => ({
      ...prev,
      [messageIndex]: tabName
    }));
  };

  const getActiveTab = (messageIndex) => {
    return activeTabs[messageIndex] || 'result';
  };


const roundNumbersInText = (text) => {
  return text.replace(/(\d+\.\d+)/g, (num) => {
    return Number(num).toFixed(0); // round to nearest whole number
  });
};




// ============================================================================
// HELPER FUNCTION - Add this BEFORE the availableTabs definition
// ============================================================================

const hasValidChartData = (rows, chartConfig) => {
  if (!rows || rows.length === 0) return false;
  
  // If chart config specifies required fields, check those specifically
  if (chartConfig?.xKey) {
    const xKey = chartConfig.xKey;
    const yKeys = chartConfig.yKeys || [];
    
    // Check if at least one row has valid data for x and y axes
    return rows.some(row => {
      const hasValidX = row[xKey] !== null && row[xKey] !== undefined && row[xKey] !== '';
      const hasValidY = yKeys.some(key => {
        const val = row[key];
        return val !== null && val !== undefined && val !== '' && !isNaN(Number(val));
      });
      return hasValidX && hasValidY;
    });
  }
  
  // Fallback: check if any numeric values exist
  return rows.some(row => 
    Object.values(row).some(val => 
      val !== null && val !== undefined && val !== '' && typeof val === 'number'
    )
  );
};


  return (
    // <div className="relative flex-1 flex flex-col items-center justify-start overflow-hidden custom-scrollbar min-h-screen">
  //   <div
  //   className="relative flex-1 flex flex-col items-center justify-start overflow-hidden custom-scrollbar min-h-screen bg-cover bg-center"
  //   style={{ backgroundImage: `url('/bg44.png')` }} // place image in /public
  // >
  //     {/* <img src="/src/assets/bg.jpg" alt="Background Image" className="fixed top-0 left-35 w-full h-full object-cover -z-10" /> */}

      
     
  //     <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 backdrop-blur-sm z-0"></div>

  //     <div className="relative z-10 flex-1 flex flex-col items-center justify-center bg-white bg-opacity-40 backdrop-blur-md p-6 shadow-xl max-w-[1200px] w-full rounded-lg mt-0 ">
  //       {showGreeting ? (
  //         <div className="flex flex-col items-center justify-center text-center w-full max-w-2xl px-4 py-24">
  //           <h1 className="text-4xl font-bold mb-4 text-[#00d9ff]">What's on your mind today?</h1>
  //           <p className="text-purple-400 text-lg mb-8">Start asking questions about your data.</p>
  //           <div className="w-full flex items-center gap-2 border border-gray-300 rounded-xl px-6 py-3 bg-gray-50 shadow">
  //             <input
  //               type="text"
  //               value={input}
  //               onChange={(e) => setInput(e.target.value)}
  //               onKeyDown={(e) => e.key === "Enter" && handleSend()}
  //               className="flex-1 bg-transparent text-lg text-gray-800 placeholder-gray-400 focus:outline-none"
  //               placeholder="Enter your message..."
  //             />
  //             <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
  //               <FiSend size={20} />
  //             </button>
  //           </div>
  //         </div>
  //       ) : (
  //         <>
  //           {/* Fixed Header */}
  //           <div className="text-3xl text-[#00ffff] font-semibold mb-4 border-b pb-2 flex items-center justify-between w-full  sticky top-0 z-20 -mx-6 px-6 -mt-6 pt-6">
  //             Conversational AI Assistant
  //             {/* <img
  //                 src={logoImage}
  //                 alt="Prowesstics Logo"
  //                 className="h-12 w-auto object-contain"
  //               /> */}
  //             {activeSource === 'database' && <span className="text-sm text-blue-300 flex items-center gap-1"><FaDatabase /> {connectedDbDetails?.database}</span>}
  //             {activeSource === 'pdf' && uploadedFilename && <span className="text-sm text-green-300 flex items-center gap-1"><FaFileAlt /> PDF ✅</span>}
  //             {activeSource === 'file' && uploadedFilename && <span className="text-sm text-green-300 flex items-center gap-1"><FaFileAlt /> File ✅</span>}
  //           </div>

  <div
      className="relative flex-1 flex flex-col items-center justify-start overflow-hidden custom-scrollbar min-h-screen"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e40af 50%, #1e3a8a 100%)",
      }}
    >
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.5; }
          50% { transform: translateY(-50px) translateX(30px) scale(1.1); opacity: 0.7; }
          100% { transform: translateY(0px) translateX(0px) scale(1); opacity: 0.5; }
        }
  
        @keyframes drift {
          0% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
  
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
  
        .orb {
          position: absolute;
          border-radius: 50%;
          opacity: 0.5;
          filter: blur(80px);
          animation: float 20s ease-in-out infinite;
          pointer-events: none;
        }
  
        .orb1 { width: 400px; height: 400px; background: #00f5ff; top: 10%; left: 15%; animation-delay: 0s; }
        .orb2 { width: 500px; height: 500px; background: #60a5fa; bottom: 5%; right: 10%; animation-delay: 3s; }
        .orb3 { width: 350px; height: 350px; background: #14b8a6; top: 60%; left: 30%; animation-delay: 6s; }
        .orb4 { width: 300px; height: 300px; background: #a78bfa; top: 30%; right: 20%; animation-delay: 9s; }
  
        .bubble {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(100,200,255,0.4));
          box-shadow: inset 0 0 20px rgba(255,255,255,0.4);
          animation: drift 25s ease-in-out infinite;
          pointer-events: none;
        }
  
        .sparkle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: white;
          border-radius: 50%;
          animation: sparkle 3s ease-in-out infinite;
          box-shadow: 0 0 6px white;
          pointer-events: none;
        }
      `}</style>
  
      {/* ✨ Animated Background Layer */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="orb orb3"></div>
        <div className="orb orb4"></div>
  
        {/* Floating Bubbles */}
        <div className="bubble" style={{ width: '80px', height: '80px', top: '20%', left: '10%', animationDelay: '0s' }}></div>
        <div className="bubble" style={{ width: '60px', height: '60px', top: '70%', left: '80%', animationDelay: '5s' }}></div>
        <div className="bubble" style={{ width: '100px', height: '100px', top: '50%', right: '15%', animationDelay: '10s' }}></div>
        <div className="bubble" style={{ width: '50px', height: '50px', bottom: '20%', left: '70%', animationDelay: '15s' }}></div>
        <div className="bubble" style={{ width: '70px', height: '70px', top: '15%', right: '40%', animationDelay: '8s' }}></div>
        <div className="bubble" style={{ width: '40px', height: '40px', bottom: '25%', left: '20%', animationDelay: '12s' }}></div>
  
        {/* Sparkles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="sparkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          ></div>
        ))}
  
        {/* Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>
  
      {/* 🌟 Main Chat Container */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center bg-white bg-opacity-20 backdrop-blur-md p-6 shadow-xl max-w-[1200px] w-full rounded-lg mt-0">
        {showGreeting ? (
          <div className="flex flex-col items-center justify-center text-center w-full max-w-2xl px-4 py-24">
            <h1 className="text-4xl font-bold mb-4 text-[#00d9ff]">What's on your mind today?</h1>
            <p className="text-purple-300 text-lg mb-8">Start asking questions about your data.</p>
            <div className="w-full flex items-center gap-2 border border-gray-300 rounded-xl px-6 py-3 bg-gray-50 shadow">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-transparent text-lg text-gray-800 placeholder-gray-400 focus:outline-none"
                placeholder="Enter your message..."
              />
              <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                <FiSend size={20} />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Fixed Header */}
            <div className="text-3xl text-[#00ffff] font-semibold mb-4 border-b pb-2 flex items-center justify-between w-full sticky top-0 z-20 -mx-6 px-6 -mt-6 pt-6">
              Conversational AI Assistant
              {activeSource === 'database' && (
                <span className="text-sm text-blue-300 flex items-center gap-1">
                  <FaDatabase /> {connectedDbDetails?.database}
                </span>
              )}
              {activeSource === 'pdf' && uploadedFilename && (
                <span className="text-sm text-green-300 flex items-center gap-1">
                  <FaFileAlt /> PDF ✅
                </span>
              )}
              {activeSource === 'file' && uploadedFilename && (
                <span className="text-sm text-green-300 flex items-center gap-1">
                  <FaFileAlt /> File ✅
                </span>
              )}
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto mb-4 pr-4 space-y-4 custom-scrollbar w-full pt-4" style={{maxHeight: 'calc(100vh - 280px)', minHeight: '300px'}}>
              {messages.map((msg, idx) => {
                const isTable = containsMarkdownTable(msg.content);
                const activeTab = getActiveTab(idx);
                
                // Count available tabs for this message
                const availableTabs = [];
                
                // Always show result tab for assistant messages
                if (msg.role === "assistant") {
                  availableTabs.push('result');
                }
                
                // Show table tab if there are rows
                if (msg.rows && msg.rows.length > 1) {
                  availableTabs.push('table');
                }
                
                // Show recommendation tab if there's a recommendation
                if (msg.recommendation && msg.role === "assistant") {
                  availableTabs.push('recommendation');
                }
                
                // Show chart tab if there's chart config
                // if (msg.chart_config && msg.rows && hasValidChartData(msg.rows, msg.chart_config)) {
                //   availableTabs.push('chart');
                // }
                // ============================================================================
                // ADDITION: Hide Chart tab when all numeric values are zero
                // ============================================================================
                if (msg.chart_config && msg.rows && hasValidChartData(msg.rows, msg.chart_config)) {
                  const numericValues = msg.rows.flatMap(row =>
                    Object.values(row)
                      .filter(val => typeof val === 'number' || (!isNaN(parseFloat(val)) && val !== null && val !== undefined))
                      .map(Number)
                  );

                  const allZeros =
                    numericValues.length > 0 &&
                    numericValues.every(v => v === 0 || v === null || isNaN(v));

                  if (!allZeros) {
                    availableTabs.push('chart');
                  } else {
                    console.warn("⚠️ Chart hidden because all numeric values are zero.");
                    msg.chart_hidden_reason = "⚠️ Chart hidden because all numeric values are zero.";
                  }
                }

                // if (msg.chart_config) {
                //   availableTabs.push('chart');
                // }

                // Show SQL tab if SQL is available
                if (msg.sql) {
                  availableTabs.push('sql');
                }

                
                return (
                  <React.Fragment key={idx}>
                    {/* User Message - Keep as is */}
                    {/* {msg.role === "user" && (
                      <div className="ml-auto bg-blue-100 text-blue-800 w-fit max-w-[85%] px-4 py-2 rounded-lg shadow-sm whitespace-pre-wrap">
                        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                          {(msg.content || msg.text || "").trim()}
                        </ReactMarkdown>
                      </div>
                    )} */}

                    {msg.role === "user" && (
                      <div className="flex justify-end">
                        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white max-w-[80%] px-5 py-3 rounded-2xl rounded-tr-md shadow-lg whitespace-pre-wrap">
                          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                            {/* {(msg.content || msg.text || "").trim()} */}
                            {cleanAssistantMessage(msg.content || msg.text)}
                          </ReactMarkdown>
                        </div>
                      </div>
                    )}


                    {/* Assistant Message with Tabs */}
                    {/* {msg.role === "assistant" && (
                      <div className="mr-auto bg-gray-100 text-gray-700 w-fit max-w-[85%] rounded-lg shadow-sm overflow-hidden"> */}
                        {/* Tab Navigation - Only show if more than one tab */}
                        {/* {availableTabs.length > 1 && ( */}
                          {/* // <div className="flex border-b border-gray-200 bg-gray-50"> */}
                          {/* <div className="flex gap-2 p-1 bg-white/90 border border-gray-200 rounded-xl shadow-sm w-fit mx-2 mt-2">
  {availableTabs.map((tabName) => {
    const isActive = activeTab === tabName;
    return (
      <button
        key={tabName}
        onClick={() => setActiveTab(idx, tabName)}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-2 ${
          isActive
            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md'
            : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
        }`}
      >
        {tabName === 'result' && '📄 Result'}
        {tabName === 'table' && '📊 Table'}
        {tabName === 'recommendation' && '💡 Insights'}
        {tabName === 'chart' && '📈 Chart'}
      </button>
    );
  })}
</div> */}



                        {/* )} */}

                                  {/* Assistant Message with Tabs */}
          {msg.role === "assistant" && (
            // <div className="mr-auto bg-gray-100 text-gray-700 w-fit max-w-[85%] rounded-lg shadow-sm overflow-hidden">
            <div className="mr-auto bg-white/100 backdrop-blur-sm text-gray-800 w-fit max-w-[85%] rounded-lg shadow-md overflow-hidden">
              {/* Tab Navigation - Only show if more than one tab */}
              {availableTabs.length > 1 && (
            // <div className="flex items-center bg-white/90 border border-gray-200 rounded-xl shadow-sm w-full mx-2 mt-2 px-2">
            <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl shadow-sm w-full mx-2 mt-2 px-2">
              {/* Tabs Section */}
              <div className="flex gap-2">
                {availableTabs.map((tabName) => {
                  const isActive = activeTab === tabName;
                  return (
                    <button
                      key={tabName}
                      onClick={() => setActiveTab(idx, tabName)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-2 ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                      }`}
                    >
                      {tabName === 'result' && '📄 Result'}
                      {tabName === 'table' && '📊 Table'}
                      {tabName === 'recommendation' && '💡 Insights'}
                      {tabName === 'chart' && '📈 Chart'}
                      {tabName === 'sql' && '📝 SQL'}   {/* 👈 New tab */}
                    </button>
                  );
                })}
              </div>

              {/* Download Icon - aligned right */}
          {(msg.rows?.length > 0 || msg.summary || msg.recommendation) && (
            <button
              onClick={async () => {
                try {
                  if (chartRef?.current?.exportAsBase64) {
                    msg.chart_base64 = await chartRef.current.exportAsBase64();
                  }
                  await downloadResponseReport(msg);
                } catch (error) {
                  console.error("❌ Download failed:", error);
                  alert(`Download failed: ${error.message}`);
                }
              }}
              className="ml-auto text-gray-600 hover:text-blue-600 p-2"
              title="Download Report"
            >
              {/* <FiDownload size={18} /> */}
            </button>
          )}
            </div>
          )}
                                  {/* Tab Content */}
                                  <div className="px-4 py-2">
                                    {/* Result Tab */}
                                    {(activeTab === 'result' || availableTabs.length === 1) && (
                                      <div>
                                        {isTable ? (
                                          <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
                                            <span className="font-semibold text-gray-800">Data Table</span>
                                            <button
                                              onClick={() => setExpandedTableContent(msg.rows)}
                                              className="text-gray-500 hover:text-blue-600"
                                              title="Expand Table"
                                            >
                                              <FiMaximize2 size={18} />
                                            </button>
                                          </div>
                                        ) : (
                                          // <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                                          //   {(msg.summary && String(msg.summary).trim().length > 0)
                                          //     ? `${String(msg.summary).trim()}`
                                          //     : (msg.content || msg.text || "").trim()}
                                          // </ReactMarkdown>


          //                                 <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          //   {msg.narrative?.opener && msg.narrative.opener.trim().length > 0
          //     ? msg.narrative.opener.trim() + "\n\n" + 
          //       (msg.narrative?.insights && msg.narrative.insights.length > 0
          //         ? msg.narrative.insights.join("\n\n")  // ✅ insights after opener
          //         : (msg.summary && String(msg.summary).trim().length > 0
          //             ? String(msg.summary).trim()
          //             : (msg.rows && msg.rows.length > 0
          //                 ? "📊 Switch to the Table or Chart tab to explore results."
          //                 : (msg.content || msg.text || "").trim()
          //               )
          //           )
          //       )
          //     : (msg.narrative?.insights && msg.narrative.insights.length > 0
          //         ? msg.narrative.insights.join("\n\n")
          //         : (msg.summary && String(msg.summary).trim().length > 0
          //             ? String(msg.summary).trim()
          //             : (msg.rows && msg.rows.length > 0
          //                 ? "📊 Switch to the Table or Chart tab to explore results."
          //                 : (msg.content || msg.text || "").trim()
          //               )
          //           )
          //       )}
          // </ReactMarkdown>
// comment on 6.11.25 for rupee change
          //                 <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          //   {[
          //     msg.conversational_opener ? String(msg.conversational_opener).trim() : "",
          //     ...(Array.isArray(msg.narrative?.insights) ? msg.narrative.insights : []),
          //     msg.summary?.trim() || "",
          //     (!msg.summary && !msg.narrative?.insights?.length && msg.rows?.length > 0)
          //       ? "📊 Switch to the Table or Chart tab to explore results."
          //       : (!msg.rows?.length ? (msg.content || msg.text || "") : "")
          //   ]
          //     .filter(Boolean)
          //     .join("\n\n")}
          // </ReactMarkdown>


          // comment on 6.11.25 for separate visibility
//           <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
//   {formatTextContent([
//     msg.conversational_opener ? String(msg.conversational_opener).trim() : "",
//     ...(Array.isArray(msg.narrative?.insights) ? msg.narrative.insights : []),
//     msg.summary?.trim() || "",
//     (!msg.summary && !msg.narrative?.insights?.length && msg.rows?.length > 0)
//       ? "📊 Switch to the Table or Chart tab to explore results."
//       : (!msg.rows?.length ? (msg.content || msg.text || "") : "")
//   ]
//     .filter(Boolean)
//     .join("\n\n"))}
// </ReactMarkdown>

// 10.11for wholenum in result
// <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
//   {formatTextContent([
//     msg.conversational_opener ? String(msg.conversational_opener).trim() : "",
//     ...(Array.isArray(msg.narrative?.insights) ? msg.narrative.insights : []),
//     msg.summary?.trim() || "",
//     // 👇 Dynamic message based on available tabs
//     (!msg.summary && !msg.narrative?.insights?.length && msg.rows?.length > 0)
//       ? (() => {
//           const hasTable = availableTabs.includes('table');
//           const hasChart = availableTabs.includes('chart');
          
//           if (hasTable && hasChart) {
//             return "📊 Switch to the Table or Chart tab to explore results.";
//           } else if (hasTable) {
//             return "📊 Switch to the Table tab to explore results.";
//           } else if (hasChart) {
//             return "📈 Switch to the Chart tab to explore results.";
//           }
//           return ""; // No table or chart available
//         })()
//       : (!msg.rows?.length ? (msg.content || msg.text || "") : "")
//   ]
//     .filter(Boolean)
//     .join("\n\n"))}
// </ReactMarkdown>

<ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
  {roundNumbersInText(
    formatTextContent([

       msg.from_corpus || msg.corpus_id
              ? ( // For corpus responses, clean up technical messages
                  (() => {
                    let text = msg.conversational_opener 
                      ? String(msg.conversational_opener).trim()
                      : (msg.summary?.trim() || "");
                    
                    // Remove technical execution messages
                    text = text.replace(/Query executed successfully\.?\s*/gi, '');
                    text = text.replace(/Retrieved \d+ row\(s\)\.?\s*/gi, '');
                    text = text.replace(/FSL has the highest count of loans with \d+\.?\s*/gi, '');
                    
                    return text.trim();
                  })()
                )
              : ( // For new responses, use the old logic
                  msg.conversational_opener 
                    ? String(msg.conversational_opener).trim() 
                    : ""
                ),
            ...(Array.isArray(msg.narrative?.insights) ? msg.narrative.insights : []),
            // ✅ FIX: Only show summary if it's NOT technical message AND NOT from corpus
            (!msg.from_corpus && !msg.corpus_id && msg.summary?.trim() && 
             !msg.summary.match(/Query executed successfully|Retrieved \d+ row/i))
              ? msg.summary.trim()
              : "",
            (!msg.conversational_opener && !msg.summary && !msg.narrative?.insights?.length && msg.rows?.length > 0)
              ? (() => {
      // msg.conversational_opener ? String(msg.conversational_opener).trim() : "",
      // ...(Array.isArray(msg.narrative?.insights) ? msg.narrative.insights : []),
      // msg.summary?.trim() || "",
      // (!msg.summary && !msg.narrative?.insights?.length && msg.rows?.length > 0)
      //   ? (() => {
            const hasTable = availableTabs.includes('table');
            const hasChart = availableTabs.includes('chart');
            
            if (hasTable && hasChart) {
              return "📊 Switch to the Table or Chart tab to explore results.";
            } else if (hasTable) {
              return "📊 Switch to the Table tab to explore results.";
            } else if (hasChart) {
              return "📈 Switch to the Chart tab to explore results.";
            }
            return "";
          })()
        : (!msg.rows?.length ? (msg.content || msg.text || "") : "")
    ]
      .filter(Boolean)
      .join("\n\n"))
  )}
</ReactMarkdown>



          //                                <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          //   {msg.narrative?.insights && msg.narrative.insights.length > 0
          //     ? msg.narrative.insights.join("\n\n")   // ✅ show insights first
          //     : (msg.summary && String(msg.summary).trim().length > 0)
          //       ? String(msg.summary).trim()
          //       : (msg.rows && msg.rows.length > 0)
          //         ? "📊 Switch to the Table or Chart tab to explore results."
          //         : (msg.content || msg.text || "").trim()}
          // </ReactMarkdown>

                                        //   <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                                        //   {msg.summary && String(msg.summary).trim().length > 0
                                        //     ? String(msg.summary).trim()
                                        //     : (msg.rows && msg.rows.length > 0)
                                        //       ? "" // ✅ prevent raw rows from dumping into bubble
                                        //       : (msg.content || msg.text || "").trim()}
                                        // </ReactMarkdown>

                                        )}
                                      </div>
                                    )}

                          

          {activeTab === 'table' && msg.rows && msg.rows.length > 0 && (
            <div>
              {/* ⚠️ Warning if > 50 rows */}
            
              {msg.rows && msg.rows.length > 10 && (
            <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-md mb-3 text-sm shadow">
              ⚠️ Too many results to display ({msg.rows.length} rows).{" "}
              <button
                className="text-blue-600 underline font-medium hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onClick={() => {
                  downloadCSV(
                    msg.session_id || sessionIdRef.current,  // Session ID
                    msg.question || input || "data_export",  // Question text
                    msg.sql,                                  // SQL query (if available)
                    msg.rows                                  // Actual data rows
                  );
                }}
                
              >
                Download full results (CSV)
              </button>
            </div>
          )}

            {/*           
            {msg.rows && msg.rows.length > 30 && (
                  <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-md mb-3 text-sm shadow">
                    ⚠️ Too many results to display ({msg.rows.length} rows).{" "}
                    <button
                      className="text-blue-600 underline font-medium hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onClick={() => {
                        const sessionId = msg.session_id || sessionIdRef.current;
                        const questionText = msg.question || input || "data";
                        downloadCSV(sessionId, questionText);
                      }}
                    >
                      Download full results (CSV)
                    </button>
                  </div>
                )} */}




              {/* Always render table */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl shadow-lg overflow-hidden">
                <div className="flex justify-between items-center px-4 py-2 border-b border-gray-300 bg-gradient-to-r from-blue-600 to-cyan-500">
                  <span className="font-semibold text-white">📊 Data Table</span>
                  {expandedTables[idx] && (
                    <button
                      onClick={() => setExpandedTables(prev => ({ ...prev, [idx]: false }))}
                      className="text-white hover:text-red-200"
                      title="Collapse Table"
                    >
                      <FiMinimize2 size={18} />
                    </button>
                  )}
                </div>

                <table className="min-w-full table-auto border-collapse border border-gray-300">
                  <thead>
                    <tr>
                      {msg.rows[0] &&
                        Object.keys(msg.rows[0])
                          .slice(0, expandedTables[idx] ? undefined : 3)
                          .map((key) => (
                            <th
                              key={key}
                              className="border border-gray-300 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold whitespace-nowrap text-center"
                            >
                              {formatHeader(key)}
                            </th>
                          ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(expandedTables[idx] ? msg.rows : msg.rows.slice(0, 8)).map((row, i) => (
                      <tr
                        key={i}
                        className={
                          i % 2 === 0
                            ? "bg-white hover:bg-blue-50"
                            : "bg-gray-100 hover:bg-blue-50"
                        }
                      >
                        {/* {Object.values(row)
                          .slice(0, expandedTables[idx] ? undefined : 3)
                          .map((val, j) => (
                            <td
                              key={j}
                              className="border border-gray-300 px-4 py-2 text-sm text-gray-800 whitespace-nowrap text-center"
                            >
                              {formatCell(val)}
                            </td>
                          ))} */}

                        {Object.entries(row)
                          .slice(0, expandedTables[idx] ? undefined : 3)
                          .map(([key, val], j) => (
                            <td
                              key={j}
                              className="border border-gray-300 px-4 py-2 text-sm text-gray-800 whitespace-nowrap text-center"
                            >
                              {formatCell(val, key)}  {/* 👈 pass column name */}
                            </td>
                          ))}
                      </tr>
                    ))}

                    {/* {msg.rows.length > 8 && !expandedTables[idx] && (
                      <tr>
                        <td
                          colSpan={3}
                          className="text-center text-gray-600 italic text-sm px-4 py-2 bg-gray-200 border-t"
                        >
                          Showing first 8 rows.{" "}
                          <button
                            onClick={() =>
                              setExpandedTables((prev) => ({ ...prev, [idx]: true }))
                            }
                            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold underline"
                            title="Expand Table"
                          >
                            Click to expand <FiMaximize2 size={16} />
                          </button>
                        </td>
                      </tr>
                    )} */}

                    {((msg.rows.length > 8 || Object.keys(msg.rows[0] || {}).length > 3) && !expandedTables[idx]) && (
                      <tr>
                        <td colSpan={3} className="text-center text-gray-600 italic text-sm px-4 py-2 bg-gray-200 border-t">
                          Showing partial data.{" "}
                          <button
                            onClick={() => setExpandedTables((prev) => ({ ...prev, [idx]: true }))}
                            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold underline"
                            title="Expand Table"
                          >
                            Click to expand <FiMaximize2 size={16} />
                          </button>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {expandedTables[idx] && (
                  <div className="text-right px-4 py-2 bg-gray-100 border-t">
                    <button
                      onClick={() =>
                        setExpandedTables((prev) => ({ ...prev, [idx]: false }))
                      }
                      className="inline-flex font-semibold underline items-center gap-1 text-red-500 hover:text-red-700"
                      title="Collapse Table"
                    >
                      Click to collapse <FiMinimize2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}



                                    {/* Recommendation Tab */}
                                    {/* Recommendation Tab */}
          {activeTab === 'recommendation' && msg.recommendation && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Gradient Header */}
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500">
                <span className="text-white text-lg">💡</span>
                <h3 className="font-semibold text-white">Recommendation</h3>
              </div>

              {/* Body - Convert Recommendation Text into Points */}
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800">
                <ul className="list-disc pl-6 space-y-2 text-sm leading-relaxed">
                  {msg.recommendation
                    .split(/\. |\n|;/) // split on period, newline, or semicolon
                    .map((point, i) => {
                      const cleaned = point.trim();
                      return cleaned ? (
                        // <li key={i}>{cleaned}{!cleaned.endsWith('.') ? '.' : ''}</li>
                        <li key={i}>
                          {formatTextContent(roundNumbersInText(cleaned))}
                          {!cleaned.endsWith('.') ? '.' : ''}
                        </li>
                        // <li key={i}>{formatTextContent(cleaned)}{!cleaned.endsWith('.') ? '.' : ''}</li>
                      ) : null;
                    })}
                </ul>
              </div>
            </div>
          )}



                                    {/* Chart Tab */}
                                    {activeTab === 'chart' && msg.chart_config && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Gradient Header */}
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500">
                <span className="text-white text-lg">📈</span>
                <h3 className="font-semibold text-white">Data Visualization</h3>
              </div>

              {/* Chart Body */}
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="w-[800px] h-[500px]">
                  <ChartRenderer config={msg.chart_config} ref={chartRef} />
                </div>
              </div>
            </div>
          )}

          {/* // Replace your existing SQL tab code with this: */}
{/* SQL Tab */}
{activeTab === 'sql' && msg.sql && (
  <div className="bg-white rounded-xl shadow-lg overflow-hidden">
    {/* Header with Copy Button */}
    <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-500">
      <div className="flex items-center gap-2">
        <span className="text-white text-lg">📝</span>
        <h3 className="font-semibold text-white">Generated SQL</h3>
      </div>
      
      <div className="flex items-center gap-3">
        {msg.response_time && (
          <span className="text-white text-sm italic">
            ⏱ {msg.response_time}
          </span>
        )}
        
        {/* Copy Icon Only */}
        <button
          onClick={() => {
            navigator.clipboard.writeText(msg.sql);
            const toast = document.createElement("div");
            toast.innerHTML = "✅ SQL copied!";
            toast.style.cssText =
              "position:fixed;top:20px;right:20px;background:#28a745;color:white;padding:10px 20px;border-radius:8px;z-index:10001;";
            document.body.appendChild(toast);
            setTimeout(() => document.body.removeChild(toast), 2000);
          }}
          className="text-white hover:text-gray-200 transition-colors"
          title="Copy SQL"
        >
          📋 Copy
        </button>
      </div>
    </div>
    
    {/* SQL Code Block */}
    <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100">
      <pre className="whitespace-pre-wrap text-sm bg-gray-900 text-green-300 rounded-lg p-4 overflow-x-auto shadow-inner font-mono">
        {msg.sql}
      </pre>
    </div>
  </div>
)}

          {/* {activeTab === 'sql' && msg.sql && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden"> */}
              {/* <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-500"> */}
              {/* <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500">
                <div className="flex items-center gap-2">
                  <span className="text-white text-lg">📝</span>
                  <h3 className="font-semibold text-white">Generated SQL</h3>
                </div>
                {msg.response_time && (
                  <span className="text-white text-sm italic">
                    ⏱ {msg.response_time}
                  </span>
                )}
              </div>
              <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 bg-gray-900 text-green-300 rounded-lg p-4 overflow-x-auto shadow-inner">
                  {msg.sql}
                </pre>
              </div>
            </div>
          )} */}


                                  </div>

                                  {/* Download Report Button - Always at bottom */}
                                  {/* {(msg.rows?.length > 0 || msg.summary || msg.recommendation) && (
                                    <div className="flex justify-end px-4 pb-2">
                                      <button
                                        onClick={async () => {
                                          console.log("📄 Download button clicked", { 
                                            msg, 
                                            chartRef: chartRef?.current,
                                            chartInstance: chartRef?.current?.chart 
                                          });
                                          
                                          try {
                                            // First, try to capture chart using the enhanced method
                                            if (chartRef?.current) {
                                              // Method 1: Try the exportAsBase64 method if available
                                              if (chartRef.current.exportAsBase64) {
                                                try {
                                                  console.log("📊 Using exportAsBase64 method");
                                                  const base64 = await chartRef.current.exportAsBase64();
                                                  msg.chart_base64 = base64;
                                                  console.log("✅ Chart captured successfully");
                                                  await downloadResponseReport(msg);
                                                  return;
                                                } catch (exportError) {
                                                  console.warn("⚠️ exportAsBase64 failed:", exportError);
                                                }
                                              }
                                              
                                              // Method 2: Try Highcharts native export
                                              const chart = chartRef.current.chart;
                                              if (chart && chart.getSVG) {
                                                try {
                                                  console.log("📊 Using Highcharts getSVG");
                                                  const svg = chart.getSVG({
                                                    exporting: {
                                                      sourceWidth: 800,
                                                      sourceHeight: 600
                                                    }
                                                  });
                                                  
                                                  // Convert SVG to image
                                                  const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
                                                  const svgUrl = URL.createObjectURL(svgBlob);
                                                  
                                                  const img = new Image();
                                                  img.onload = async () => {
                                                    const canvas = document.createElement('canvas');
                                                    const ctx = canvas.getContext('2d');
                                                    canvas.width = 800;
                                                    canvas.height = 600;
                                                    
                                                    ctx.fillStyle = 'white';
                                                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                                                    ctx.drawImage(img, 0, 0);
                                                    
                                                    msg.chart_base64 = canvas.toDataURL('image/png', 0.8);
                                                    URL.revokeObjectURL(svgUrl);
                                                    
                                                    console.log("✅ Chart captured via getSVG");
                                                    await downloadResponseReport(msg);
                                                  };
                                                  
                                                  img.onerror = async () => {
                                                    console.warn("⚠️ SVG to image failed, downloading without chart");
                                                    URL.revokeObjectURL(svgUrl);
                                                    await downloadResponseReport(msg);
                                                  };
                                                  
                                                  img.src = svgUrl;
                                                  return;
                                                  
                                                } catch (svgError) {
                                                  console.warn("⚠️ getSVG failed:", svgError);
                                                }
                                              }
                                              
                                              // Method 3: Try DOM-based capture
                                              const chartContainer = chartRef.current.container || chartRef.current;
                                              if (chartContainer) {
                                                const svgElement = chartContainer.querySelector('svg');
                                                if (svgElement) {
                                                  try {
                                                    console.log("📊 Using DOM SVG capture");
                                                    const svgData = new XMLSerializer().serializeToString(svgElement);
                                                    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
                                                    const svgUrl = URL.createObjectURL(svgBlob);
                                                    
                                                    const img = new Image();
                                                    img.onload = async () => {
                                                      const canvas = document.createElement('canvas');
                                                      const ctx = canvas.getContext('2d');
                                                      const rect = svgElement.getBoundingClientRect();
                                                      canvas.width = rect.width || 800;
                                                      canvas.height = rect.height || 600;
                                                      
                                                      ctx.fillStyle = 'white';
                                                      ctx.fillRect(0, 0, canvas.width, canvas.height);
                                                      ctx.drawImage(img, 0, 0);
                                                      
                                                      msg.chart_base64 = canvas.toDataURL('image/png', 0.8);
                                                      URL.revokeObjectURL(svgUrl);
                                                      
                                                      console.log("✅ Chart captured via DOM SVG");
                                                      await downloadResponseReport(msg);
                                                    };
                                                    
                                                    img.onerror = async () => {
                                                      console.warn("⚠️ DOM SVG capture failed");
                                                      URL.revokeObjectURL(svgUrl);
                                                      await downloadResponseReport(msg);
                                                    };
                                                    
                                                    img.src = svgUrl;
                                                    return;
                                                    
                                                  } catch (domError) {
                                                    console.warn("⚠️ DOM capture failed:", domError);
                                                  }
                                                }
                                              }
                                            }
                                            
                                            // If all chart capture methods fail, download without chart
                                            console.warn("⚠️ All chart capture methods failed, downloading report without chart");
                                            await downloadResponseReport(msg);
                                            
                                          } catch (error) {
                                            console.error("❌ Download failed:", error);
                                            // Show error to user
                                            alert(`Download failed: ${error.message}`);
                                          }
                                        }}
                                        className="text-xs text-blue-600 bg-white border border-gray-300 px-3 py-1 rounded-full shadow hover:bg-blue-50 transition"
                                        title="Download Response Report"
                                      >
                                        📄 Download Report
                                      </button>
                                    </div>
                                  )} */}
              {/* === Feedback + Copy Toolbar === */}
              {/* === Feedback + Copy Toolbar === */}
              <div className="flex items-center justify-end gap-4 px-3 py-1 bg-gray-100 text-gray-500 text-sm">

                {/* Copy */}
                {/* <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      msg.summary || msg.content || msg.answer || ""
                    );
                    msg.copied = true;
                    setConversationsData([...conversationsData]);

                    // reset after 2s
                    setTimeout(() => {
                      msg.copied = false;
                      setConversationsData([...conversationsData]);
                    }, 5000);
                  }}
                  className={`transition ${
                    msg.copied ? "text-green-600" : "hover:text-blue-600"
                  }`}
                  title="Copy response"
                >
                  {msg.copied ? <FiCheck size={20} /> : <FiCopy size={20} />}
                </button> */}

                {/* Copy */}
          <button
            onClick={() => {
              let copyText = "";

              if (activeTab === "result") {
                copyText =
                  [
                    msg.conversational_opener ? String(msg.conversational_opener).trim() : "",
                    ...(Array.isArray(msg.narrative?.insights) ? msg.narrative.insights : []),
                    msg.summary?.trim() || "",
                    (!msg.summary && !msg.narrative?.insights?.length && msg.rows?.length > 0)
                      ? "📊 Switch to the Table or Chart tab to explore results."
                      : (!msg.rows?.length ? (msg.content || msg.text || "") : "")
                  ]
                    .filter(Boolean)
                    .join("\n\n");
              } else if (activeTab === "table" && msg.rows?.length > 0) {
                // Convert rows to CSV-like string
                const headers = Object.keys(msg.rows[0]).join(", ");
                const data = msg.rows.map(r => Object.values(r).join(", ")).join("\n");
                copyText = `${headers}\n${data}`;
              } else if (activeTab === "recommendation" && msg.recommendation) {
                copyText = msg.recommendation;
              } else if (activeTab === "chart" && msg.chart_config) {
                copyText = JSON.stringify(msg.chart_config, null, 2);
              } else if (activeTab === "sql" && msg.sql) {
            copyText = msg.sql;
          }
              else {
                // fallback
                copyText = msg.summary || msg.content || msg.answer || "";
              }

              navigator.clipboard.writeText(copyText);
              msg.copied = true;
              setConversationsData([...conversationsData]);

              setTimeout(() => {
                msg.copied = false;
                setConversationsData([...conversationsData]);
              }, 5000);
            }}
            className={`transition ${msg.copied ? "text-green-600" : "hover:text-blue-600"}`}
            title="Copy response"
          >
            {msg.copied ? <FiCheck size={20} /> : <FiCopy size={20} />}
          </button>


           {/* ✅ REPLACE THE THUMBS UP/DOWN SECTION WITH THIS: */}
  
 {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
{/* ✅ CONDITIONAL FEEDBACK BUTTONS - Hide for Corpus Responses */}
{/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
 {/* ================================ */}
                  {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
{/* ✅ CONDITIONAL FEEDBACK BUTTONS - Hide for Corpus Responses */}
{/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
{msg.from_corpus || msg.hide_feedback || msg.corpus_id ? (
  // ✅ Show Corpus Badge
  <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 shadow-sm">
    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
    </svg>
    <span className="text-xs font-semibold text-blue-700">
      From Knowledge Base
    </span>
    {msg.corpus_similarity && msg.corpus_similarity > 0 && (
      <span className="text-xs text-blue-600 font-medium">
        {/* ({Math.round(msg.corpus_similarity * 100)}% match) */}
      </span>
    )}
  </div>
) : msg.feedbackSubmitted ? (
  // ✅ Show feedback status
  <div className="flex items-center gap-2 text-sm">
    {msg.feedback === "positive" ? (
      <span className="flex items-center gap-1.5 text-green-600 font-medium">
        <FiThumbsUp size={16} /> Feedback submitted - Thank you!
      </span>
    ) : msg.feedback === "negative" ? (
      <span className="flex items-center gap-1.5 text-red-600 font-medium">
        <FiThumbsDown size={16} /> Feedback received - We'll improve!
      </span>
    ) : null}
  </div>
) : (
  // ✅ Show Thumbs Up/Down buttons
  <div className="flex items-center gap-3">
    <span className="text-xs text-gray-500 font-medium">Was this helpful?</span>
    
    <button
      onClick={async () => {
        try {
          await handleFeedback("yes", msg, setInput, handleSend, () => {
            msg.feedback = "positive";
            msg.feedbackSubmitted = true;
            setConversationsData([...conversationsData]);
          });
        } catch (err) {
          console.error("Feedback error:", err);
        }
      }}
      className={`
        flex items-center gap-1 px-3 py-1.5 rounded-lg
        transition-all duration-200 ease-in-out
        ${msg.feedback === "positive" 
          ? "bg-green-100 text-green-700 border border-green-300" 
          : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-green-50 hover:text-green-600 hover:border-green-300"
        }
      `}
      title="This response was helpful"
      disabled={msg.feedbackSubmitted}
    >
      <FiThumbsUp size={18} />
      <span className="text-xs font-medium">Yes</span>
    </button>

    <button
      onClick={async () => {
        try {
          await handleFeedback("no", msg, setInput, handleSend, () => {
            msg.feedback = "negative";
            msg.feedbackSubmitted = true;
            setConversationsData([...conversationsData]);
          });
        } catch (err) {
          console.error("Feedback error:", err);
        }
      }}
      className={`
        flex items-center gap-1 px-3 py-1.5 rounded-lg
        transition-all duration-200 ease-in-out
        ${msg.feedback === "negative" 
          ? "bg-red-100 text-red-700 border border-red-300" 
          : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-300"
        }
      `}
      title="This response needs improvement"
      disabled={msg.feedbackSubmitted}
    >
      <FiThumbsDown size={18} />
      <span className="text-xs font-medium">No</span>
    </button>
  </div>
)}
                
              </div>
                                  {/* Feedback Section */}
                                  {/* 
                                  
                                  
                                  {!msg.feedbackSubmitted && (
                                    <div className="flex gap-2 mt-2 items-center px-4 pb-2">
                                      <span className="text-sm text-gray-600">Was this helpful?</span>
                                      <button
                                        onClick={() =>
                                          handleFeedback('yes', msg, setInput, handleSend, () => {
                                            msg.feedbackSubmitted = true;
                                            setConversationsData([...conversationsData]);
                                          })
                                        }
                                        className="px-3 py-1 text-sm text-white bg-green-500 rounded hover:bg-green-600"
                                      >
                                        Yes
                                      </button>
                                      <button
                                        onClick={() =>
                                          handleFeedback('no', msg, setInput, handleSend, () => {
                                            msg.feedbackSubmitted = true;
                                            setConversationsData([...conversationsData]);
                                          })
                                        }
                                        className="px-3 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"
                                      >
                                        No
                                      </button>
                                    </div>
                                  )} */}
                                </div>
                              )}

                    {/* Suggest next month follow-up */}
                    {msg.role === "user" && (() => {
                      const nextMonthQ = generateNextMonthQuestion(msg.content);
                      return nextMonthQ ? (
                        <div className="ml-auto mt-1 max-w-[85%]">
                        </div>
                      ) : null;
                    })()}
                  </React.Fragment>
                );
              })}
             {/* {isLoading && <div className="ml-2 flex gap-1 animate-pulse"><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /></div>} */}
              {isLoading && <div className="ml-2 flex gap-1 animate-pulse"><div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-bounce" /><div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} /><div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}} /></div>}
              <div ref={messagesEndRef} />
            </div>

            {/* 🌟 Suggestions Above Input */}
            {suggestions.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-2 justify-start w-full max-w-[80%]">
                {suggestions.map((sugg, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(sugg.text)}
                    className="text-sm bg-white border border-blue-300 text-blue-600 px-3 py-1 rounded-md shadow-sm hover:bg-blue-50 transition"
                  >
                    {sugg.text}
                  </button>
                ))}
              </div>
            )}

            {/* Fixed Input at Bottom */}
            <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 w-full max-w-[80%] bg-white bg-opacity-90 backdrop-blur-md">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none"
                placeholder="Enter your message..."
              />
              <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                <FiSend size={18} />
              </button>
            </div>

            {expandedTableContent && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white rounded-lg max-w-5xl w-full p-4 overflow-auto max-h-[90vh]">
                  <div className="flex justify-between items-center border-b pb-2 mb-4">
                    <h2 className="text-lg font-semibold">Full Table View</h2>
                    <button onClick={() => setExpandedTableContent(null)} className="text-gray-600 hover:text-red-600">
                      <FiMinimize2 size={18} />
                    </button>
                  </div>
                  <table className="table-auto border-collapse border border-gray-400 w-full">
                    <thead><tr>{Object.keys(expandedTableContent[0]).map((key) => <th key={key} className="border border-gray-300 px-2 py-1">{key}</th>)}</tr></thead>
                    <tbody>{expandedTableContent.map((row, i) => (<tr key={i}>{Object.values(row).map((val, j) => <td key={j} className="border border-gray-300 px-2 py-1">{val}</td>)}</tr>))}</tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
        {/* <ChatPDF /> */}
          {/* ✅ ADD THIS RIGHT HERE - SQL Confirmation Modal */}
      

          <YearConversionModal />

      </div>
    </div>
  );
};

export default ChatPage;

//<SqlConfirmationModal />...............   const containsMarkdownTable = (content) => /\|.*\|.*\n\|-.*-\|.*/.test(content);
//   const showGreeting = messages.length === 1 && messages[0].initial;


  


//  return (
//     <div className="relative flex-1 flex flex-col items-center justify-start overflow-hidden custom-scrollbar min-h-screen">
//       {/* <img src="/src/assets/bg.jpg" alt="Background Image" className="fixed top-0 left-35 w-full h-full object-cover -z-10" /> */}
     
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 backdrop-blur-sm z-0"></div>

//       <div className="relative z-10 flex-1 flex flex-col items-center justify-center bg-white bg-opacity-40 backdrop-blur-md p-6 shadow-xl max-w-[1200px] w-full rounded-lg mt-0 ">
//         {showGreeting ? (
//           <div className="flex flex-col items-center justify-center text-center w-full max-w-2xl px-4 py-24">
//             <h1 className="text-4xl font-bold mb-4 text-[#00d9ff]">What's on your mind today?</h1>
//             <p className="text-purple-400 text-lg mb-8">Start asking questions about your data.</p>
//             <div className="w-full flex items-center gap-2 border border-gray-300 rounded-xl px-6 py-3 bg-gray-50 shadow">
//               <input
//                 type="text"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleSend()}
//                 className="flex-1 bg-transparent text-lg text-gray-800 placeholder-gray-400 focus:outline-none"
//                 placeholder="Enter your message..."
//               />
//               <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
//                 <FiSend size={20} />
//               </button>
//             </div>
//           </div>
//         ) : (
//           <>
//             {/* Fixed Header */}
//             <div className="text-3xl text-[#00ffff] font-semibold mb-4 border-b pb-2 flex items-center justify-between w-full  sticky top-0 z-20 -mx-6 px-6 -mt-6 pt-6">
//               Prowesstics AI
//               {activeSource === 'database' && <span className="text-sm text-blue-300 flex items-center gap-1"><FaDatabase /> {connectedDbDetails?.database}</span>}
//               {activeSource === 'pdf' && uploadedFilename && <span className="text-sm text-green-300 flex items-center gap-1"><FaFileAlt /> PDF ✅</span>}
//               {activeSource === 'file' && uploadedFilename && <span className="text-sm text-green-300 flex items-center gap-1"><FaFileAlt /> File ✅</span>}
//             </div>

//             {/* Messages Container */}
//             <div className="flex-1 overflow-y-auto mb-4 pr-4 space-y-4 custom-scrollbar w-full pt-4" style={{maxHeight: 'calc(100vh - 280px)', minHeight: '300px'}}>
//               {messages.map((msg, idx) => {
//                 const isTable = containsMarkdownTable(msg.content);
                
//                 return (
//                   <React.Fragment key={idx}>
//                     <div className={`w-fit max-w-[85%] px-4 py-2 rounded-lg shadow-sm whitespace-pre-wrap ${
//                       msg.role === "user" ? "ml-auto bg-blue-100 text-blue-800" : "mr-auto bg-gray-100 text-gray-700"
//                     }`}>

//                       {isTable ? (
//                       <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
//                         <span className="font-semibold text-white-800">Data Table</span>
//                         <button
//                           onClick={() => setExpandedTableContent(msg.rows)}
//                           className="text-gray-500 hover:text-blue-600"
//                           title="Expand Table"
//                         >
//                           <FiMaximize2 size={18} />
//                         </button>
//                       </div>
//                     ) : (
//                       <>
//                         {/* Legacy combined renderer kept, but disabled to avoid duplicate output */}
//                         {false && (
//                           // <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{msg.content}</ReactMarkdown>
//                           <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
//                             {`${(msg.content ?? msg.text ?? "")}${msg.summary ? `\n\n📌 **Summary:**\n${msg.summary}` : ""}`}
//                           </ReactMarkdown>
//                         )}

//                         {/* USER: show the typed question */}
//                         {msg.role === "user" ? (
//                           <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
//                             {(msg.content || msg.text || "").trim()}
//                           </ReactMarkdown>
//                         ) : (
//                           // BOT: show only Summary (hide raw answer like "4955"); fallback to content if no summary exists
//                           <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
//                             {(msg.summary && String(msg.summary).trim().length > 0)
//                               ? `${String(msg.summary).trim()}`
//                               // ? `📌 **Summary:**\n${String(msg.summary).trim()}`
//                               : (msg.content || msg.text || "").trim()}
//                           </ReactMarkdown>
//                         )}
//                       </>
//                       )}
//                     </div>

//                      {/* 👇 Add the summary card here (outside the bubble) */}
//   {/* {msg.role === "assistant" && msg.summary && (
//     <div className="mr-auto mt-2 max-w-[85%] bg-white/60 border border-gray-200 rounded-md p-3 text-sm">
//       <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.summary}</ReactMarkdown>
//     </div>
//   )} */}
//                       {/* {isTable ? (
//                         <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
//                           <span className="font-semibold text-white-800">Data Table</span>
//                           <button onClick={() => setExpandedTableContent(msg.rows)} className="text-gray-500 hover:text-blue-600" title="Expand Table">
//                             <FiMaximize2 size={18} />
//                           </button>
//                         </div>
//                       ) : (
//                         // <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{msg.content}</ReactMarkdown>
//                          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
//                               {`${msg.content}${msg.summary ? `\n\n📌 **Summary:**\n${msg.summary}` : ""}`}
//                             </ReactMarkdown> */}

                            
//                     {/* //   )}
//                     // </div> */}
//                      {/* Download report button below response on the right */}
//    {/* // Updated button component in your React app
// // Replace your existing download button with this: */}

// {msg.role === "assistant" && (msg.rows?.length > 0 || msg.summary || msg.recommendation) && (
//   <div className="flex justify-end w-full">
//     <button
//       onClick={async () => {
//         console.log("📄 Download button clicked", { 
//           msg, 
//           chartRef: chartRef?.current,
//           chartInstance: chartRef?.current?.chart 
//         });
        
//         try {
//           // First, try to capture chart using the enhanced method
//           if (chartRef?.current) {
//             // Method 1: Try the exportAsBase64 method if available
//             if (chartRef.current.exportAsBase64) {
//               try {
//                 console.log("📊 Using exportAsBase64 method");
//                 const base64 = await chartRef.current.exportAsBase64();
//                 msg.chart_base64 = base64;
//                 console.log("✅ Chart captured successfully");
//                 await downloadResponseReport(msg);
//                 return;
//               } catch (exportError) {
//                 console.warn("⚠️ exportAsBase64 failed:", exportError);
//               }
//             }
            
//             // Method 2: Try Highcharts native export
//             const chart = chartRef.current.chart;
//             if (chart && chart.getSVG) {
//               try {
//                 console.log("📊 Using Highcharts getSVG");
//                 const svg = chart.getSVG({
//                   exporting: {
//                     sourceWidth: 800,
//                     sourceHeight: 600
//                   }
//                 });
                
//                 // Convert SVG to image
//                 const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
//                 const svgUrl = URL.createObjectURL(svgBlob);
                
//                 const img = new Image();
//                 img.onload = async () => {
//                   const canvas = document.createElement('canvas');
//                   const ctx = canvas.getContext('2d');
//                   canvas.width = 800;
//                   canvas.height = 600;
                  
//                   ctx.fillStyle = 'white';
//                   ctx.fillRect(0, 0, canvas.width, canvas.height);
//                   ctx.drawImage(img, 0, 0);
                  
//                   msg.chart_base64 = canvas.toDataURL('image/png', 0.8);
//                   URL.revokeObjectURL(svgUrl);
                  
//                   console.log("✅ Chart captured via getSVG");
//                   await downloadResponseReport(msg);
//                 };
                
//                 img.onerror = async () => {
//                   console.warn("⚠️ SVG to image failed, downloading without chart");
//                   URL.revokeObjectURL(svgUrl);
//                   await downloadResponseReport(msg);
//                 };
                
//                 img.src = svgUrl;
//                 return;
                
//               } catch (svgError) {
//                 console.warn("⚠️ getSVG failed:", svgError);
//               }
//             }
            
//             // Method 3: Try DOM-based capture
//             const chartContainer = chartRef.current.container || chartRef.current;
//             if (chartContainer) {
//               const svgElement = chartContainer.querySelector('svg');
//               if (svgElement) {
//                 try {
//                   console.log("📊 Using DOM SVG capture");
//                   const svgData = new XMLSerializer().serializeToString(svgElement);
//                   const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
//                   const svgUrl = URL.createObjectURL(svgBlob);
                  
//                   const img = new Image();
//                   img.onload = async () => {
//                     const canvas = document.createElement('canvas');
//                     const ctx = canvas.getContext('2d');
//                     const rect = svgElement.getBoundingClientRect();
//                     canvas.width = rect.width || 800;
//                     canvas.height = rect.height || 600;
                    
//                     ctx.fillStyle = 'white';
//                     ctx.fillRect(0, 0, canvas.width, canvas.height);
//                     ctx.drawImage(img, 0, 0);
                    
//                     msg.chart_base64 = canvas.toDataURL('image/png', 0.8);
//                     URL.revokeObjectURL(svgUrl);
                    
//                     console.log("✅ Chart captured via DOM SVG");
//                     await downloadResponseReport(msg);
//                   };
                  
//                   img.onerror = async () => {
//                     console.warn("⚠️ DOM SVG capture failed");
//                     URL.revokeObjectURL(svgUrl);
//                     await downloadResponseReport(msg);
//                   };
                  
//                   img.src = svgUrl;
//                   return;
                  
//                 } catch (domError) {
//                   console.warn("⚠️ DOM capture failed:", domError);
//                 }
//               }
//             }
//           }
          
//           // If all chart capture methods fail, download without chart
//           console.warn("⚠️ All chart capture methods failed, downloading report without chart");
//           await downloadResponseReport(msg);
          
//         } catch (error) {
//           console.error("❌ Download failed:", error);
//           // Show error to user
//           alert(`Download failed: ${error.message}`);
//         }
//       }}
//       className="mt-1 text-xs text-blue-600 bg-white border border-gray-300 px-3 py-1 rounded-full shadow hover:bg-blue-50 transition"
//       title="Download Response Report"
//     >
//       📄 Download Report
//     </button>
//   </div>
// )}

                    


//                     {/* 🌟 LLM Recommendation */}
//                     {msg.recommendation && msg.role === "assistant" && (
//                       <div className="mr-auto bg-yellow-100 text-yellow-800 px-4 py-2 rounded-md shadow-sm mt-2 max-w-[85%] text-sm border-l-4 border-yellow-400">
//                         <strong>🔎 Recommendation:</strong> {msg.recommendation}
//                       </div>
//                     )}

//                     {/* {msg.recommendation && msg.role === "assistant" && (
//                                   <div style={styles.recommendationBox}>
//                                     <div style={styles.recommendationHeader}>🔎 Recommendation</div>
//                                     <ul style={{ paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
//                                       {msg.recommendation
//                                         .split(/\n|\. /) // split by newline or period+space
//                                         .filter((line) => line.trim() !== "")
//                                         .map((line, index) => (
//                                           <li key={index} style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
//                                             {line.trim().replace(/\.$/, '')}.
//                                           </li>
//                                         ))}
//                                     </ul>
//                                   </div>
//                                 )} */}

//                     {/* {msg.recommendation && msg.role === "assistant" && (
//   <div className="mr-auto bg-yellow-100 text-yellow-800 px-4 py-2 rounded-md shadow-sm mt-2 max-w-[85%] text-sm border-l-4 border-yellow-400">
//     <div className="font-semibold text-gray-900">Recommendation</div>
//     <ul className="list-disc pl-6 mt-2">
//       {msg.recommendation
//         .split(/\n|\. /)
//         .filter(line => line.trim() !== "")
//         .map((line, i) => (
//           <li key={i} className="mb-2 leading-relaxed">
//             {line.trim().replace(/\.$/, "")}.
//           </li>
//         ))}
//     </ul>
//   </div>
// )} */}


//                     {msg.role === 'assistant' && !msg.feedbackSubmitted && (
//                       <div className="flex gap-2 mt-2 items-center">
//                         <span className="text-sm text-yellow-200 rounded">Was this helpful?</span>
//                         <button
//                           onClick={() =>
//                             handleFeedback('yes', msg, setInput, handleSend, () => {
//                               msg.feedbackSubmitted = true;
//                               setConversationsData([...conversationsData]);
//                             })
//                           }
//                           className="px-3 py-1 text-sm text-white bg-green-500 rounded hover:bg-green-600"
//                         >
//                           Yes
//                         </button>
//                         <button
//                           onClick={() =>
//                             handleFeedback('no', msg, setInput, handleSend, () => {
//                               msg.feedbackSubmitted = true;
//                               setConversationsData([...conversationsData]);
//                             })
//                           }
//                           className="px-3 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"
//                         >
//                           No
//                         </button>
//                       </div>
//                     )}

//                     {/* // ✅ Inside your message rendering loop
//                     {msg.role === 'assistant' && (
//                       <div className="flex gap-2 mt-2 items-center">
//                         <span className="text-sm text-yellow-200 rounded">Was this helpful?</span>
//                         <button
//                           onClick={() => handleFeedback('yes', msg, setInput, handleSend)}
//                           className="px-3 py-1 text-sm text-white bg-green-500 rounded hover:bg-green-600"
//                         >Yes</button>
//                         <button
//                           onClick={() => handleFeedback('no', msg, setInput, handleSend)}
//                           className="px-3 py-1 text-sm text-white bg-red-400 rounded hover:bg-red-600"
//                         >No</button>
//                       </div>
//                     )} */}

//                     {/* {msg.role === "assistant" && msg.query_used && (
//                         <SQLToggle sql={msg.query_used} />
//                       )} */}
                   
//                     {/* Suggest next month follow-up */}
//                     {msg.role === "user" && (() => {
//                       const nextMonthQ = generateNextMonthQuestion(msg.content);
//                       return nextMonthQ ? (
//                         <div className="ml-auto mt-1 max-w-[85%]">
//                           {/* <div
//                             onClick={() => setInput(nextMonthQ)}
//                             className="text-sm text-blue-600 bg-blue-50 px-3 py-2 rounded-md cursor-pointer hover:bg-blue-100 shadow-sm"
//                           > */}
//                             {/* Try asking: <strong>{nextMonthQ}</strong> */}
//                           </div>
//                         // </div>
//                       ) : null;
//                     })()}

//                     {msg.rows && msg.rows.length > 50 && (
//   <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-md mb-3 text-sm">
//     Too many results to display ({msg.rows.length} rows).{" "}
//     <button
//       className="text-blue-600 underline font-medium hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
//       onClick={() => {
//         // 🔧 FIX 7: Use the correct session ID from the message
//         const sessionId = msg.session_id || sessionIdRef.current;
//         const questionText = msg.question || input || "data";
       
//         console.log("🔽 Download button clicked");
//         console.log("📋 Using session ID:", sessionId);
//         console.log("📋 Using question:", questionText);
       
//         downloadCSV(sessionId, questionText);
//       }}
//     >
//       Download full results (CSV)
//     </button>
//   </div>
// )}

// {msg.rows && msg.rows.length > 1 && msg.rows.length <= 50 && (
//   <div className="mt-2">
//     <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
//       <span className="font-semibold text-white">Data Table</span>
//       {expandedTables[idx] && (
//         <button
//           onClick={() =>
//             setExpandedTables(prev => ({ ...prev, [idx]: false }))
//           }
//           className="text-gray-500 hover:text-red-600"
//           title="Collapse Table"
//         >
//           <FiMinimize2 size={18} />
//         </button>
//       )}
//     </div>
//     <table className="min-w-full table-auto border-collapse border border-gray-400">
//       <thead>
//         <tr>
//           {(msg.rows[0] &&
//             Object.keys(msg.rows[0])
//               .slice(0, expandedTables[idx] ? undefined : 3)
//               .map((key) => (
//                 <th
//                   key={key}
//                   className="border border-gray-300 px-2 py-1 bg-gray-500 text-white whitespace-nowrap"
//                 >
//                   {formatHeader(key)} {/* 👈 header prettified */}
//                 </th>
//               )))}
//         </tr>
//       </thead>
//       <tbody>
//         {(expandedTables[idx] ? msg.rows : msg.rows.slice(0, 8)).map((row, i) => (
//           <tr key={i}>
//             {Object.values(row)
//               .slice(0, expandedTables[idx] ? undefined : 3)
//               .map((val, j) => (
//                 <td
//                   key={j}
//                   className="border border-gray-300 px-2 py-1 text-white whitespace-nowrap"
//                 >
//                   {formatCell(val)} {/* 👈 numeric to 2 decimals */}
//                 </td>
//               ))}
//           </tr>
//         ))}
//         {msg.rows.length > 8 && !expandedTables[idx] && (
//           <tr>
//             <td
//               colSpan={3}
//               className="text-center text-gray-700 italic text-base font-semibold px-4 py-2 bg-gray-50"
//             >
//               Showing first 8 rows.{" "}
//               <button
//                 onClick={() =>
//                   setExpandedTables((prev) => ({ ...prev, [idx]: true }))
//                 }
//                 className="inline-flex items-center gap-1 text-blue-800 hover:text-blue-800 font-bold underline"
//                 title="Expand Table"
//               >
//                 Click to expand <FiMaximize2 size={16} />
//               </button>
//             </td>
//           </tr>
//         )}
//       </tbody>
//     </table>

//     {expandedTables[idx] && (
//       <div className="text-right mt-2">
//         <button
//           onClick={() =>
//             setExpandedTables((prev) => ({ ...prev, [idx]: false }))
//           }
//           className="inline-flex font-bold underline items-center gap-1 text-red-500 hover:text-red-700"
//           title="Collapse Table"
//         >
//           Click to collapse <FiMinimize2 size={16} />
//         </button>
//       </div>
//     )}
//   </div>
// )}


//                     {/* {msg.rows && msg.rows.length > 50 && (
//                       <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-md mb-3 text-sm">
//                         Too many results to display ({msg.rows.length} rows).{" "}
//                         <button
//                           className="text-blue-600 underline font-medium hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                           onClick={() => {
//                             // 🔧 FIX 7: Use the correct session ID from the message
//                             const sessionId = msg.session_id || sessionIdRef.current;
//                             const questionText = msg.question || input || "data";
                           
//                             console.log("🔽 Download button clicked");
//                             console.log("📋 Using session ID:", sessionId);
//                             console.log("📋 Using question:", questionText);
                           
//                             downloadCSV(sessionId, questionText);
//                           }}
//                         >
//                           Download full results (CSV)
//                         </button>
//                       </div>
//                     )}

//                     {msg.rows && msg.rows.length > 1 && msg.rows.length <= 50 && (
//                       <div className="mt-2">
//                         <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
//                           <span className="font-semibold text-white">Data Table</span>
//                           {expandedTables[idx] && (
//                             <button
//                               onClick={() =>
//                                 setExpandedTables(prev => ({ ...prev, [idx]: false }))
//                               }
//                               className="text-gray-500 hover:text-red-600"
//                               title="Collapse Table"
//                             >
//                               <FiMinimize2 size={18} />
//                             </button>
//                           )}
//                         </div>
//                         <table className="min-w-full table-auto border-collapse border border-gray-400">
//                           <thead>
//                             <tr>
//                               {(msg.rows[0] &&
//                                 Object.keys(msg.rows[0])
//                                   .slice(0, expandedTables[idx] ? undefined : 3)
//                                   .map((key) => (
//                                     <th
//                                       key={key}
//                                       className="border border-gray-300 px-2 py-1 bg-gray-500 text-white whitespace-nowrap"
//                                     >
//                                       {key}
//                                     </th>
//                                   )))}
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {(expandedTables[idx] ? msg.rows : msg.rows.slice(0, 8)).map((row, i) => (
//                               <tr key={i}>
//                                 {Object.values(row)
//                                   .slice(0, expandedTables[idx] ? undefined : 3)
//                                   .map((val, j) => (
//                                     <td
//                                       key={j}
//                                       className="border border-gray-300 px-2 py-1 text-white whitespace-nowrap"
//                                     >
//                                       {val}
//                                     </td>
//                                   ))}
//                               </tr>
//                             ))}
//                             {msg.rows.length > 8 && !expandedTables[idx] && (
//                               <tr>
//                                 <td
//                                   colSpan={3}
//                                   className="text-center text-gray-700 italic text-base font-semibold px-4 py-2 bg-gray-50"
//                                 >
//                                   Showing first 8 rows.{" "}
//                                   <button
//                                     onClick={() =>
//                                       setExpandedTables((prev) => ({ ...prev, [idx]: true }))
//                                     }
//                                     className="inline-flex items-center gap-1 text-blue-800 hover:text-blue-800 font-bold underline"
//                                     title="Expand Table"
//                                   >
//                                     Click to expand <FiMaximize2 size={16} />
//                                   </button>
//                                 </td>
//                               </tr>
//                             )}
//                           </tbody>
//                         </table>
                        

//                         {expandedTables[idx] && (
//                           <div className="text-right mt-2">
//                             <button
//                               onClick={() =>
//                                 setExpandedTables((prev) => ({ ...prev, [idx]: false }))
//                               }
//                               className="inline-flex font-bold underline items-center gap-1 text-red-500 hover:text-red-700"
//                               title="Collapse Table"
//                             >
//                               Click to collapse <FiMinimize2 size={16} />
//                             </button>
//                           </div>
//                         )}
//                       </div>
//                     )} */}
//                   {msg.chart_config && (
//               <div className="chart-section" style={{ marginBottom: '20px' }}>
//                 <h4 style={{ 
//                   fontSize: '14px', 
//                   fontWeight: 'bold', 
//                   color: 'white', 
//                   marginBottom: '10px' 
//                 }}>
//                    Data Visualization
//                 </h4>
//                 {/* <ChartRenderer config={msg.chart_config} /> */}
//                 <ChartRenderer config={msg.chart_config} ref={chartRef} />
//               </div>
//             )}


//                   </React.Fragment>
//                 );
//               })}
//              {isLoading && <div className="ml-2 flex gap-1 animate-pulse"><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /></div>}
//               <div ref={messagesEndRef} />
//             </div>

//             {/* 🌟 Suggestions Above Input */}
//             {suggestions.length > 0 && (
//               <div className="mb-3 flex flex-wrap gap-2 justify-start w-full max-w-[80%]">
//                 {suggestions.map((sugg, idx) => (
//                   <button
//                     key={idx}
//                     onClick={() => handleSuggestionClick(sugg.text)}
//                     className="text-sm bg-white border border-blue-300 text-blue-600 px-3 py-1 rounded-md shadow-sm hover:bg-blue-50 transition"
//                   >
//                     {sugg.text}
//                   </button>
//                 ))}
//               </div>
//             )}

//             {/* Fixed Input at Bottom */}
//             <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 w-full max-w-[80%] bg-white bg-opacity-90 backdrop-blur-md">
//               <input
//                 type="text"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleSend()}
//                 className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none"
//                 placeholder="Enter your message..."
//               />
//               <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
//                 <FiSend size={18} />
//               </button>
//             </div>

//             {expandedTableContent && (
//               <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                 <div className="bg-white rounded-lg max-w-5xl w-full p-4 overflow-auto max-h-[90vh]">
//                   <div className="flex justify-between items-center border-b pb-2 mb-4">
//                     <h2 className="text-lg font-semibold">Full Table View</h2>
//                     <button onClick={() => setExpandedTableContent(null)} className="text-gray-600 hover:text-red-600">
//                       <FiMinimize2 size={18} />
//                     </button>
//                   </div>
//                   <table className="table-auto border-collapse border border-gray-400 w-full">
//                     <thead><tr>{Object.keys(expandedTableContent[0]).map((key) => <th key={key} className="border border-gray-300 px-2 py-1">{key}</th>)}</tr></thead>
//                     <tbody>{expandedTableContent.map((row, i) => (<tr key={i}>{Object.values(row).map((val, j) => <td key={j} className="border border-gray-300 px-2 py-1">{val}</td>)}</tr>))}</tbody>
//                   </table>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//         <ChatPDF />
//       </div>
//     </div>
//   );
// };

// export default ChatPage;














//   return (
//     <div className="relative flex-1 flex flex-col items-center justify-start overflow-hidden custom-scrollbar min-h-screen">
//       {/* <img src="/src/assets/bg.jpg" alt="Background Image" className="fixed top-0 left-35 w-full h-full object-cover -z-10" /> */}
      
//       <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-40 backdrop-blur-sm z-0"></div>
// {/* 
//       <div className="relative z-10 flex-1 flex flex-col items-center justify-center bg-white bg-opacity-40 backdrop-blur-md p-6 shadow-xl max-w-[1200px] w-full rounded-lg m-4"> */}
//       <div className="relative z-10 flex-1 flex flex-col items-center justify-start bg-white bg-opacity-40 backdrop-blur-md p-6 shadow-xl max-w-[1200px] w-full rounded-lg m-4">
//         {showGreeting ? (
//           <div className="flex flex-col items-center justify-center text-center w-full max-w-2xl px-4 py-24">
//             <h1 className="text-4xl font-bold mb-4 text-[#00d9ff]">What's on your mind today?</h1>
//             <p className="text-purple-400 text-lg mb-8">Start asking questions about your data.</p>
//             <div className="w-full flex items-center gap-2 border border-gray-300 rounded-xl px-6 py-3 bg-gray-50 shadow">
//               <input
//                 type="text"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleSend()}
//                 className="flex-1 bg-transparent text-lg text-gray-800 placeholder-gray-400 focus:outline-none"
//                 placeholder="Enter your message..."
//               />
//               <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
//                 <FiSend size={20} />
//               </button>
//             </div>
//           </div>
//         ) : (
//           <>
//             {/* <div className="text-3xl text-[#00ffff] font-semibold mb-4 border-b pt-4 flex items-center justify-between w-full"> */}
//             <div className="text-3xl text-[#00ffff] font-semibold mb-4 border-b pb-2 flex items-center justify-between w-full sticky top-0 z-10">
//               Prowesstics AI
//               {activeSource === 'database' && <span className="text-sm text-blue-300 flex items-center gap-1"><FaDatabase /> {connectedDbDetails?.database}</span>}
//               {activeSource === 'pdf' && uploadedFilename && <span className="text-sm text-green-300 flex items-center gap-1"><FaFileAlt /> PDF ✅</span>}
//               {activeSource === 'file' && uploadedFilename && <span className="text-sm text-green-300 flex items-center gap-1"><FaFileAlt /> File ✅</span>}
//             </div>

//             {/* <div className="flex-1 overflow-y-auto mb-10 pr-4 space-y-4 custom-scrollbar w-full" style={{maxHeight: 'calc(100vh - 300px)', minHeight: '370px'}}> */}
//             <div className="flex-1 overflow-y-auto mb-4 pr-4 space-y-4 custom-scrollbar w-full" style={{maxHeight: 'calc(100vh - 250px)', minHeight: '300px'}}>
//               {messages.map((msg, idx) => {
//                 const isTable = containsMarkdownTable(msg.content);
//                 return (
//                   <React.Fragment key={idx}>
//                     <div className={`w-fit max-w-[85%] px-4 py-2 rounded-lg shadow-sm whitespace-pre-wrap ${
//                       msg.role === "user" ? "ml-auto bg-blue-100 text-blue-800" : "mr-auto bg-gray-100 text-gray-700"
//                     }`}>
//                       {isTable ? (
//                         <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
//                           <span className="font-semibold text-white-800">Data Table</span>
//                           <button onClick={() => setExpandedTableContent(msg.rows)} className="text-gray-500 hover:text-blue-600" title="Expand Table">
//                             <FiMaximize2 size={18} />
//                           </button>
//                         </div>
//                       ) : (
//                         <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{msg.content}</ReactMarkdown>
//                       )}
//                     </div>

//                     {/* 🌟 LLM Recommendation */}
//                     {msg.recommendation && msg.role === "assistant" && (
//                       <div className="mr-auto bg-yellow-100 text-yellow-800 px-4 py-2 rounded-md shadow-sm mt-2 max-w-[85%] text-sm border-l-4 border-yellow-400">
//                         <strong>🔎 Recommendation:</strong> {msg.recommendation}
//                       </div>
//                     )}

//                     {/* {msg.role === "assistant" && msg.query_used && (
//                         <SQLToggle sql={msg.query_used} />
//                       )} */}
                    
//                     {/* Suggest next month follow-up */}
//                     {msg.role === "user" && (() => {
//                       const nextMonthQ = generateNextMonthQuestion(msg.content);
//                       return nextMonthQ ? (
//                         <div className="ml-auto mt-1 max-w-[85%]">
//                           {/* <div
//                             onClick={() => setInput(nextMonthQ)}
//                             className="text-sm text-blue-600 bg-blue-50 px-3 py-2 rounded-md cursor-pointer hover:bg-blue-100 shadow-sm"
//                           > */}
//                             {/* Try asking: <strong>{nextMonthQ}</strong> */}
//                           </div>
//                         // </div>
//                       ) : null;
//                     })()}

//                     {msg.rows && msg.rows.length > 50 && (
//                       <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-2 rounded-md mb-3 text-sm">
//                         Too many results to display ({msg.rows.length} rows).{" "}
//                         <button
//                           className="text-blue-600 underline font-medium hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                           onClick={() => {
//                             // 🔧 FIX 7: Use the correct session ID from the message
//                             const sessionId = msg.session_id || sessionIdRef.current;
//                             const questionText = msg.query_used || input || "data";
                            
//                             console.log("🔽 Download button clicked");
//                             console.log("📋 Using session ID:", sessionId);
//                             console.log("📋 Using question:", questionText);
                            
//                             downloadCSV(sessionId, questionText);
//                           }}
//                         >
//                           Download full results (CSV)
//                         </button>
//                       </div>
//                     )}



//                     {msg.rows && msg.rows.length > 5 && msg.rows.length <= 50 && (
//                       <div className="mt-2">
//                         <div className="flex justify-between items-center pb-2 border-b border-gray-200 mb-2">
//                           <span className="font-semibold text-white">Data Table</span>
//                           {expandedTables[idx] && (
//                             <button
//                               onClick={() =>
//                                 setExpandedTables(prev => ({ ...prev, [idx]: false }))
//                               }
//                               className="text-gray-500 hover:text-red-600"
//                               title="Collapse Table"
//                             >
//                               <FiMinimize2 size={18} />
//                             </button>
//                           )}
//                         </div>
//                         <table className="min-w-full table-auto border-collapse border border-gray-400">
//                           <thead>
//                             <tr>
//                               {(msg.rows[0] &&
//                                 Object.keys(msg.rows[0])
//                                   .slice(0, expandedTables[idx] ? undefined : 3)
//                                   .map((key) => (
//                                     <th
//                                       key={key}
//                                       className="border border-gray-300 px-2 py-1 bg-gray-500 text-white whitespace-nowrap"
//                                     >
//                                       {key}
//                                     </th>
//                                   )))}
//                             </tr>
//                           </thead>
//                           <tbody>
//                             {(expandedTables[idx] ? msg.rows : msg.rows.slice(0, 8)).map((row, i) => (
//                               <tr key={i}>
//                                 {Object.values(row)
//                                   .slice(0, expandedTables[idx] ? undefined : 3)
//                                   .map((val, j) => (
//                                     <td
//                                       key={j}
//                                       className="border border-gray-300 px-2 py-1 text-white whitespace-nowrap"
//                                     >
//                                       {val}
//                                     </td>
//                                   ))}
//                               </tr>
//                             ))}
//                             {msg.rows.length > 8 && !expandedTables[idx] && (
//                               <tr>
//                                 <td
//                                   colSpan={3}
//                                   className="text-center text-gray-700 italic text-base font-semibold px-4 py-2 bg-gray-50"
//                                 >
//                                   Showing first 8 rows.{" "}
//                                   <button
//                                     onClick={() =>
//                                       setExpandedTables((prev) => ({ ...prev, [idx]: true }))
//                                     }
//                                     className="inline-flex items-center gap-1 text-blue-800 hover:text-blue-800 font-bold underline"
//                                     title="Expand Table"
//                                   >
//                                     Click to expand <FiMaximize2 size={16} />
//                                   </button>
//                                 </td>
//                               </tr>
//                             )}
//                           </tbody>
//                         </table>

//                         {expandedTables[idx] && (
//                           <div className="text-right mt-2">
//                             <button
//                               onClick={() =>
//                                 setExpandedTables((prev) => ({ ...prev, [idx]: false }))
//                               }
//                               className="inline-flex items-center gap-1 text-red-500 hover:text-red-700"
//                               title="Collapse Table"
//                             >
//                               Click to collapse <FiMinimize2 size={16} />
//                             </button>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                     {msg.chart && <div className="mt-4 px-4 py-2 rounded-lg shadow-sm bg-gray-100">{renderChart(msg.chart)}</div>}
//                   </React.Fragment>
//                 );
//               })}
//              {isLoading && <div className="ml-2 flex gap-1 animate-pulse"><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /><div className="w-2.5 h-2.5 bg-gray-400 rounded-full" /></div>}
//               <div ref={messagesEndRef} />
//             </div>

//             {/* 🌟 Suggestions Above Input */}
//               {suggestions.length > 0 && (
//                 <div className="mb-3 flex flex-wrap gap-2 justify-start w-full max-w-[80%]">
//                   {suggestions.map((sugg, idx) => (
//                     <button
//                       key={idx}
//                       onClick={() => handleSuggestionClick(sugg.text)}
//                       className="text-sm bg-white border border-blue-300 text-blue-600 px-3 py-1 rounded-md shadow-sm hover:bg-blue-50 transition"
//                     >
//                       {sugg.text}
//                     </button>
//                   ))}
//                 </div>
//               )}

//             {/* <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 w-full max-w-[80%]"> */}
//             <div className="mt-auto flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2 bg-gray-50 w-full max-w-[80%] sticky bottom-0 z-10">
//               <input
//                 type="text"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={(e) => e.key === "Enter" && handleSend()}
//                 className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none"
//                 placeholder="Enter your message..."
//               />
//               <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
//                 <FiSend size={18} />
//               </button>
//             </div>

//             {expandedTableContent && (
//               <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
//                 <div className="bg-white rounded-lg max-w-5xl w-full p-4 overflow-auto max-h-[90vh]">
//                   <div className="flex justify-between items-center border-b pb-2 mb-4">
//                     <h2 className="text-lg font-semibold">Full Table View</h2>
//                     <button onClick={() => setExpandedTableContent(null)} className="text-gray-600 hover:text-red-600">
//                       <FiMinimize2 size={18} />
//                     </button>
//                   </div>
//                   <table className="table-auto border-collapse border border-gray-400 w-full">
//                     <thead><tr>{Object.keys(expandedTableContent[0]).map((key) => <th key={key} className="border border-gray-300 px-2 py-1">{key}</th>)}</tr></thead>
//                     <tbody>{expandedTableContent.map((row, i) => (<tr key={i}>{Object.values(row).map((val, j) => <td key={j} className="border border-gray-300 px-2 py-1">{val}</td>)}</tr>))}</tbody>
//                   </table>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//         {/* <ChatPDF /> */}
//       </div>
//     </div>
//   );
// };

// export default ChatPage;