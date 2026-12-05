import { clearCachedToken, getAccessToken } from './googleAuth';

export interface GoogleContactItem {
  resourceName: string;
  fullName: string;
  businessName: string;
  phoneNumber: string;
}

interface PeoplePerson {
  resourceName?: string;
  names?: Array<{ displayName?: string; givenName?: string; familyName?: string }>;
  organizations?: Array<{ name?: string; title?: string }>;
  phoneNumbers?: Array<{ value?: string; canonicalForm?: string }>;
}

const PEOPLE_API_BASE = 'https://people.googleapis.com/v1';

export class AuthRequiredError extends Error {
  constructor(message = 'Your Google session expired. Please sign in with Google again.') {
    super(message);
    this.name = 'AuthRequiredError';
  }
}

function mapPersonToContact(person: PeoplePerson): GoogleContactItem {
  const nameObj = person.names?.[0];
  const fullName =
    nameObj?.displayName?.trim() ||
    [nameObj?.givenName, nameObj?.familyName].filter(Boolean).join(' ').trim() ||
    '';
  const businessName = person.organizations?.[0]?.name?.trim() || '';
  const phoneNumber =
    person.phoneNumbers?.[0]?.value?.trim() ||
    person.phoneNumbers?.[0]?.canonicalForm?.trim() ||
    '';

  return {
    resourceName: person.resourceName || `${fullName}-${phoneNumber}`,
    fullName,
    businessName,
    phoneNumber,
  };
}

async function authorizedPeopleFetch(url: string, init?: RequestInit) {
  const token = await getAccessToken();
  if (!token) {
    throw new AuthRequiredError('Please sign in with Google to access Google Contacts.');
  }

  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
  });

  if (response.status === 401 || response.status === 403) {
    clearCachedToken();
    throw new AuthRequiredError(
      'Google Contacts permission is required or has expired. Please sign in again.'
    );
  }

  if (!response.ok) {
    let errorMessage = 'Unable to connect to Google Contacts right now.';
    try {
      const errorData = await response.json();
      if (errorData?.error?.message) {
        errorMessage = errorData.error.message;
      }
    } catch {
      // Ignore JSON parsing failures on error responses
    }
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function fetchMyProfileContact(): Promise<GoogleContactItem> {
  const data: PeoplePerson = await authorizedPeopleFetch(
    `${PEOPLE_API_BASE}/people/me?personFields=names,organizations,phoneNumbers`
  );
  return mapPersonToContact(data);
}

export async function fetchGoogleContacts(): Promise<GoogleContactItem[]> {
  const data: { connections?: PeoplePerson[] } = await authorizedPeopleFetch(
    `${PEOPLE_API_BASE}/people/me/connections?personFields=names,organizations,phoneNumbers&pageSize=100&sortOrder=FIRST_NAME_ASCENDING`
  );

  const connections = data.connections || [];
  return connections
    .map(mapPersonToContact)
    .filter((c) => Boolean(c.fullName || c.phoneNumber || c.businessName));
}

export async function createStudioContact(params: {
  name: string;
  organization: string;
  title: string;
  phoneNumber: string;
}): Promise<GoogleContactItem> {
  const payload = {
    names: [{ givenName: params.name }],
    organizations: [{ name: params.organization, title: params.title }],
    phoneNumbers: [{ value: params.phoneNumber, type: 'work' }],
  };

  const created: PeoplePerson = await authorizedPeopleFetch(
    `${PEOPLE_API_BASE}/people:createContact`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );

  return mapPersonToContact(created);
}
