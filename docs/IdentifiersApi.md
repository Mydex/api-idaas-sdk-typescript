# .IdentifiersApi

All URIs are relative to *https://idp.mydexid.org*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getIdentifierInvite**](IdentifiersApi.md#getIdentifierInvite) | **GET** /members/invite/{invite} | Fetch an invitation code and identifier auth data.
[**patchNotifyStatus**](IdentifiersApi.md#patchNotifyStatus) | **PATCH** /members/notify/status | Update the status of a notification.
[**postInviteStatus**](IdentifiersApi.md#postInviteStatus) | **POST** /members/invite/status | Check the status of an invite.
[**postNotifyMemberViaIdentifier**](IdentifiersApi.md#postNotifyMemberViaIdentifier) | **POST** /members/notify | Send a notification to a member via its identifier.
[**postStoreAndSendIdentifierInvite**](IdentifiersApi.md#postStoreAndSendIdentifierInvite) | **POST** /members/invite | Store an invitation code and send notification.


# **getIdentifierInvite**
> GetInviteResponse getIdentifierInvite()

Retrieves the invitation data for a given invite code.

### Example


```typescript
import { createConfiguration, IdentifiersApi } from '';
import type { IdentifiersApiGetIdentifierInviteRequest } from '';

const configuration = createConfiguration();
const apiInstance = new IdentifiersApi(configuration);

const request: IdentifiersApiGetIdentifierInviteRequest = {
    // The invitation code
  invite: "a1b2c3d4e5f6",
};

const data = await apiInstance.getIdentifierInvite(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **invite** | [**string**] | The invitation code | defaults to undefined


### Return type

**GetInviteResponse**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully retrieved invitation. |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **patchNotifyStatus**
> CreateIdentifierResponse patchNotifyStatus()

Updates the status of a notification identifier.

### Example


```typescript
import { createConfiguration, IdentifiersApi } from '';
import type { IdentifiersApiPatchNotifyStatusRequest } from '';

const configuration = createConfiguration();
const apiInstance = new IdentifiersApi(configuration);

const request: IdentifiersApiPatchNotifyStatusRequest = {
  
  updateNotificationStatusRequestBody: {
    identifier: "550e8400-e29b-41d4-a716-446655440000",
  },
};

const data = await apiInstance.patchNotifyStatus(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **updateNotificationStatusRequestBody** | **UpdateNotificationStatusRequestBody**|  |


### Return type

**CreateIdentifierResponse**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully updated notification status. |  -  |
**400** | Bad Request |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **postInviteStatus**
> InviteStatusResponse postInviteStatus()

Checks the status of an invitation without modifying it.

### Example


```typescript
import { createConfiguration, IdentifiersApi } from '';
import type { IdentifiersApiPostInviteStatusRequest } from '';

const configuration = createConfiguration();
const apiInstance = new IdentifiersApi(configuration);

const request: IdentifiersApiPostInviteStatusRequest = {
  
  inviteStatusRequestBody: {
    identifier: "550e8400-e29b-41d4-a716-446655440000",
    appUrl: "https://example.com",
    clientId: "client123",
    conNid: "456",
    orgId: "org789",
    projectId: "proj123",
    itemId: "item456",
    type: "identifier",
  },
};

const data = await apiInstance.postInviteStatus(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **inviteStatusRequestBody** | **InviteStatusRequestBody**|  |


### Return type

**InviteStatusResponse**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully checked invite status. |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **postNotifyMemberViaIdentifier**
> CreateIdentifierResponse postNotifyMemberViaIdentifier()

Sends a notification (email or SMS) to a member using their identifier for authentication.

### Example


```typescript
import { createConfiguration, IdentifiersApi } from '';
import type { IdentifiersApiPostNotifyMemberViaIdentifierRequest } from '';

const configuration = createConfiguration();
const apiInstance = new IdentifiersApi(configuration);

const request: IdentifiersApiPostNotifyMemberViaIdentifierRequest = {
  
  notifyMemberRequestBody: {
    identifierAuth: {
      parentUuid: "550e8400-e29b-41d4-a716-446655440000",
      appUrl: "https://example.com",
      clientId: "client123",
      conNid: "456",
      orgId: "org789",
      projectId: "proj123",
      itemId: "item456",
      type: "notification",
    },
    messageEmail: "Please verify your identity",
    messageSms: "Please verify your identity",
  },
};

const data = await apiInstance.postNotifyMemberViaIdentifier(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **notifyMemberRequestBody** | **NotifyMemberRequestBody**|  |


### Return type

**CreateIdentifierResponse**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully sent notification. |  -  |
**400** | Bad Request |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **postStoreAndSendIdentifierInvite**
> GetInviteResponse postStoreAndSendIdentifierInvite()

Stores an invitation code and sends an invitation to the member via their identifier.

### Example


```typescript
import { createConfiguration, IdentifiersApi } from '';
import type { IdentifiersApiPostStoreAndSendIdentifierInviteRequest } from '';

const configuration = createConfiguration();
const apiInstance = new IdentifiersApi(configuration);

const request: IdentifiersApiPostStoreAndSendIdentifierInviteRequest = {
  
  inviteRequestBody: {
    identifier: "550e8400-e29b-41d4-a716-446655440000",
    appUrl: "https://example.com",
    clientId: "client123",
    conNid: "456",
    orgId: "org789",
    projectId: "proj123",
    itemId: "item456",
    type: "identifier",
    messageEmail: "Please complete your registration",
    messageSms: "Please complete your registration",
  },
};

const data = await apiInstance.postStoreAndSendIdentifierInvite(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **inviteRequestBody** | **InviteRequestBody**|  |


### Return type

**GetInviteResponse**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully stored invitation and sent notification. |  -  |
**400** | Bad Request |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


