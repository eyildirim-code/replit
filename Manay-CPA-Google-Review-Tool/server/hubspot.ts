import { Client } from '@hubspot/api-client';

function getAccessToken(): string {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  
  if (!token) {
    throw new Error('HUBSPOT_ACCESS_TOKEN not found in environment variables');
  }
  
  return token;
}

export function getUncachableHubSpotClient() {
  const accessToken = getAccessToken();
  return new Client({ accessToken });
}

export async function createHubSpotFeedback(data: {
  contactId: string | null;
  rating: number;
  comments: string | null;
}) {
  console.log('[HubSpot] Starting ticket creation process...');
  console.log('[HubSpot] Input data:', { contactId: data.contactId, rating: data.rating, hasComments: !!data.comments });
  
  try {
    console.log('[HubSpot] Attempting to get HubSpot client...');
    const client = getUncachableHubSpotClient();
    console.log('[HubSpot] Client obtained successfully');
    
    const ticketContent = `Rating: ${data.rating}/5 stars\nDate: ${new Date().toLocaleString('tr-TR')}\nComments: ${data.comments || 'No comments provided'}`;
    
    const ticketProperties: any = {
      hs_pipeline: "0",
      hs_pipeline_stage: "1",
      subject: `Customer Feedback - ${data.rating}/5 Stars`,
      content: ticketContent,
      hs_ticket_category: "GENERAL_INQUIRY",
      source_type: "FORM",
    };

    const associations = data.contactId ? [
      {
        to: { id: data.contactId },
        types: [
          {
            associationCategory: "HUBSPOT_DEFINED",
            associationTypeId: 16,
          },
        ],
      },
    ] : [];

    console.log('[HubSpot] Sending ticket creation request...');
    console.log('[HubSpot] Ticket properties:', JSON.stringify(ticketProperties, null, 2));
    console.log('[HubSpot] Associations:', JSON.stringify(associations, null, 2));

    const response = await client.apiRequest({
      method: 'POST',
      path: '/crm/v3/objects/tickets',
      body: {
        properties: ticketProperties,
        associations: associations,
      },
    });
    
    console.log('[HubSpot] API response status:', response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('[HubSpot] ❌ API Error Response:', errorText);
      throw new Error(`HubSpot API returned ${response.status}: ${errorText}`);
    }
    
    const ticketResponse = await response.json();
    
    console.log('[HubSpot] ✅ Ticket created successfully! ID:', ticketResponse.id);
    if (data.contactId) {
      console.log('[HubSpot] ✅ Ticket associated with contact:', data.contactId);
    }
    return ticketResponse;
  } catch (error: any) {
    console.error('[HubSpot] ❌ ERROR in ticket creation:');
    console.error('[HubSpot] Error type:', error.constructor.name);
    console.error('[HubSpot] Error message:', error.message);
    console.error('[HubSpot] Full error:', error);
    if (error.response) {
      console.error('[HubSpot] API response error:', await error.response.text().catch(() => 'Unable to read response'));
    }
    throw error;
  }
}
