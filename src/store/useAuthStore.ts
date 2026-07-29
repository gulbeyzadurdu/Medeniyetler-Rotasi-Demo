import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState, UserProfile, LegalConsentState, MedicalProfile, ICEContact } from '../types';

const DEFAULT_MEDICAL: MedicalProfile = {
  bloodType: 'A+',
  chronicDiseases: [],
  allergies: [],
  regularMedications: [],
  additionalNotes: '',
  iceContacts: [],
};

const DEFAULT_CONSENTS: LegalConsentState = {
  kvkkApproved: false,
  kvkkApprovedAt: null,
  locationConsent: false,
  healthDataConsent: false,
  emergencyDataSharingConsent: false,
  marketingConsent: false,
};

interface AuthStore extends AuthState {
  login: (method: AuthState['authMethod'], fullName: string, email?: string, phone?: string) => void;
  loginAsGuest: () => void;
  logout: () => void;
  updateMedicalProfile: (profile: MedicalProfile) => void;
  updateConsents: (consents: Partial<LegalConsentState>) => void;
  addICEContact: (contact: ICEContact) => void;
  removeICEContact: (index: number) => void;
  canStartTracking: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      token: null,
      authMethod: 'GUEST',

      login: (method, fullName, email, phoneNumber) => {
        const userId = `usr_${Date.now()}`;
        const user: UserProfile = {
          userId,
          fullName,
          email,
          phoneNumber,
          medicalProfile: DEFAULT_MEDICAL,
          legalConsents: DEFAULT_CONSENTS,
          completedRoutes: [],
          stamps: [],
          createdAt: Date.now(),
        };
        set({
          isAuthenticated: true,
          user,
          token: `tok_${userId}`,
          authMethod: method,
        });
      },

      loginAsGuest: () => {
        const user: UserProfile = {
          userId: `guest_${Date.now()}`,
          fullName: 'Misafir Kullanıcı',
          medicalProfile: DEFAULT_MEDICAL,
          legalConsents: DEFAULT_CONSENTS,
          completedRoutes: [],
          stamps: [],
          createdAt: Date.now(),
        };
        set({ isAuthenticated: true, user, token: null, authMethod: 'GUEST' });
      },

      logout: () => {
        set({ isAuthenticated: false, user: null, token: null, authMethod: 'GUEST' });
      },

      updateMedicalProfile: (profile) => {
        set(state => ({
          user: state.user ? { ...state.user, medicalProfile: profile } : null,
        }));
      },

      updateConsents: (consents) => {
        set(state => {
          if (!state.user) return {};
          const updated: LegalConsentState = {
            ...state.user.legalConsents,
            ...consents,
          };
          if (consents.locationConsent || consents.healthDataConsent || consents.emergencyDataSharingConsent) {
            updated.kvkkApproved = updated.locationConsent && updated.healthDataConsent && updated.emergencyDataSharingConsent;
            if (updated.kvkkApproved && !state.user.legalConsents.kvkkApproved) {
              updated.kvkkApprovedAt = Date.now();
            }
          }
          return { user: { ...state.user, legalConsents: updated } };
        });
      },

      addICEContact: (contact) => {
        set(state => {
          if (!state.user) return {};
          const contacts = state.user.medicalProfile.iceContacts;
          if (contacts.length >= 3) return {};
          return {
            user: {
              ...state.user,
              medicalProfile: {
                ...state.user.medicalProfile,
                iceContacts: [...contacts, contact],
              },
            },
          };
        });
      },

      removeICEContact: (index) => {
        set(state => {
          if (!state.user) return {};
          const contacts = state.user.medicalProfile.iceContacts.filter((_, i) => i !== index);
          return {
            user: {
              ...state.user,
              medicalProfile: { ...state.user.medicalProfile, iceContacts: contacts },
            },
          };
        });
      },

      canStartTracking: () => {
        const { user, authMethod } = get();
        if (authMethod === 'GUEST') return false;
        if (!user) return false;
        const c = user.legalConsents;
        return c.locationConsent && c.healthDataConsent && c.emergencyDataSharingConsent;
      },
    }),
    { name: 'medeniyetler-auth' }
  )
);
