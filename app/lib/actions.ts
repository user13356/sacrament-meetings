'use server';

import { signIn, auth } from '@/auth';
import { AuthError } from 'next-auth';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import {
  addMeeting,
  updateMeeting as updateMeetingDB,
  deleteMeeting as deleteMeetingDB,
} from '@/lib/meetings-db';

import type { MeetingFormState } from '@/lib/types';