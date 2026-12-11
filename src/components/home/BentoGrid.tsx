import React from "react";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/app/Logo";
import { useSupabase } from "@/integrations/supabase/auth-middleware";
import { useProfile } from "@/lib/chat-queries";
import { GUEST_MESSAGE_LIMIT } from "@/lib/guest";
import { cn } from "@/lib/utils";
import { CalendarCheck2, PenLine, UsersRound } from "lucide-react";

export function BentoGrid() {