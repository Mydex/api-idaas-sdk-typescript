# .ConnectionsApi

All URIs are relative to *https://idp.mydexid.org*

Method | HTTP request | Description
------------- | ------------- | -------------
[**postFtcSetup**](ConnectionsApi.md#postFtcSetup) | **POST** /ftc/setup | Set up a First Time Connection URL.
[**postIdentify**](ConnectionsApi.md#postIdentify) | **POST** /identify | Set up an identification URL.


# **postFtcSetup**
> FtcUrlResponse postFtcSetup()

Generates a one-time URL for a member to complete First Time Connection. Requires OAuth2.0 authentication.

### Example


```typescript
import { createConfiguration, ConnectionsApi } from '';
import type { ConnectionsApiPostFtcSetupRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ConnectionsApi(configuration);

const request: ConnectionsApiPostFtcSetupRequest = {
  
  ftcSetupRequestBody: {
    connectionNid: "123",
    connectionTokenHash: "abc123hashed",
    returnTo: "https://example.com/callback",
    mydexid: "mydex123",
    version: 1,
    linkingToken: "unique_linking_token",
  },
};

const data = await apiInstance.postFtcSetup(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **ftcSetupRequestBody** | **FtcSetupRequestBody**|  |


### Return type

**FtcUrlResponse**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Successfully created FTC setup URL. |  -  |
**400** | Bad Request |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)

# **postIdentify**
> IdentifyUrlResponse postIdentify()

Generates a one-time URL for identifying a member without requiring them to know their MydexID. Requires OAuth2.0 authentication.

### Example


```typescript
import { createConfiguration, ConnectionsApi } from '';
import type { ConnectionsApiPostIdentifyRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ConnectionsApi(configuration);

const request: ConnectionsApiPostIdentifyRequest = {
  
  identifyRequestBody: {
    connectionNid: "123",
    connectionTokenHash: "abc123hashed",
    returnTo: "https://example.com/callback",
    linkingToken: "unique_linking_token",
  },
};

const data = await apiInstance.postIdentify(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **identifyRequestBody** | **IdentifyRequestBody**|  |


### Return type

**IdentifyUrlResponse**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Successfully created identify URL. |  -  |
**400** | Bad Request |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


