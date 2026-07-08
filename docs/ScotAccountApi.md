# .ScotAccountApi

All URIs are relative to *https://idp.mydexid.org*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getMydexIdFromScotAccountSub**](ScotAccountApi.md#getMydexIdFromScotAccountSub) | **GET** /members/scotaccount/{sub} | Check if a ScotAccount sub GUID has an associated MydexID.


# **getMydexIdFromScotAccountSub**
> string getMydexIdFromScotAccountSub()

Retrieves the MydexID associated with a ScotAccount GUID.

### Example


```typescript
import { createConfiguration, ScotAccountApi } from '';
import type { ScotAccountApiGetMydexIdFromScotAccountSubRequest } from '';

const configuration = createConfiguration();
const apiInstance = new ScotAccountApi(configuration);

const request: ScotAccountApiGetMydexIdFromScotAccountSubRequest = {
    // The ScotAccount GUID
  sub: "123e4567-e89b-12d3-a456-426614174000",
};

const data = await apiInstance.getMydexIdFromScotAccountSub(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sub** | [**string**] | The ScotAccount GUID | defaults to undefined


### Return type

**string**

### Authorization

[oauth2](README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully retrieved MydexID. |  -  |
**400** | Bad Request |  -  |
**401** | Unauthorized |  -  |

[[Back to top]](#) [[Back to API list]](README.md#documentation-for-api-endpoints) [[Back to Model list]](README.md#documentation-for-models) [[Back to README]](README.md)


