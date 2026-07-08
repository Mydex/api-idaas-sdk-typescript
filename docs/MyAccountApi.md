# .MyAccountApi

All URIs are relative to *https://idp.mydexid.org*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getMydexIdFromMyAccountSvt**](MyAccountApi.md#getMydexIdFromMyAccountSvt) | **GET** /members/myaccount/{svt} | Check if a MyAccount SVT has an associated MydexID.


# **getMydexIdFromMyAccountSvt**
> string getMydexIdFromMyAccountSvt()

Retrieves the MydexID associated with a MyAccount SVT.

### Example


```typescript
import { createConfiguration, MyAccountApi } from '';
import type { MyAccountApiGetMydexIdFromMyAccountSvtRequest } from '';

const configuration = createConfiguration();
const apiInstance = new MyAccountApi(configuration);

const request: MyAccountApiGetMydexIdFromMyAccountSvtRequest = {
    // The MyAccount security verification token
  svt: "abc123xyz456",
};

const data = await apiInstance.getMydexIdFromMyAccountSvt(request);
console.log('API called successfully. Returned data:', data);
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **svt** | [**string**] | The MyAccount security verification token | defaults to undefined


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


