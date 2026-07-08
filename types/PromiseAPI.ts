import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, PromiseConfigurationOptions, wrapOptions } from '../configuration'
import { PromiseMiddleware, Middleware, PromiseMiddlewareWrapper } from '../middleware';

import { AuthErrorResponse } from '../models/AuthErrorResponse';
import { AuthErrorResponseError } from '../models/AuthErrorResponseError';
import { CreateIdentifierResponse } from '../models/CreateIdentifierResponse';
import { ErrorResponse } from '../models/ErrorResponse';
import { FtcIdentifyUrlResponse } from '../models/FtcIdentifyUrlResponse';
import { FtcSetupRequestBody } from '../models/FtcSetupRequestBody';
import { FtcUrlResponse } from '../models/FtcUrlResponse';
import { GetIdentifiersResponse } from '../models/GetIdentifiersResponse';
import { GetInviteResponse } from '../models/GetInviteResponse';
import { IdentifierAuthObject } from '../models/IdentifierAuthObject';
import { IdentifierObject } from '../models/IdentifierObject';
import { IdentifyRequestBody } from '../models/IdentifyRequestBody';
import { IdentifyUrlResponse } from '../models/IdentifyUrlResponse';
import { InviteRequestBody } from '../models/InviteRequestBody';
import { InviteStatusRequestBody } from '../models/InviteStatusRequestBody';
import { InviteStatusResponse } from '../models/InviteStatusResponse';
import { NotifyMemberRequestBody } from '../models/NotifyMemberRequestBody';
import { UpdateNotificationStatusRequestBody } from '../models/UpdateNotificationStatusRequestBody';
import { ObservableConnectionsApi } from './ObservableAPI';

import { ConnectionsApiRequestFactory, ConnectionsApiResponseProcessor} from "../apis/ConnectionsApi";
export class PromiseConnectionsApi {
    private api: ObservableConnectionsApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ConnectionsApiRequestFactory,
        responseProcessor?: ConnectionsApiResponseProcessor
    ) {
        this.api = new ObservableConnectionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Generates a one-time URL for a member to complete First Time Connection. Requires OAuth2.0 authentication.
     * Set up a First Time Connection URL.
     * @param [ftcSetupRequestBody]
     */
    public postFtcSetupWithHttpInfo(ftcSetupRequestBody?: FtcSetupRequestBody, _options?: PromiseConfigurationOptions): Promise<HttpInfo<FtcUrlResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postFtcSetupWithHttpInfo(ftcSetupRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Generates a one-time URL for a member to complete First Time Connection. Requires OAuth2.0 authentication.
     * Set up a First Time Connection URL.
     * @param [ftcSetupRequestBody]
     */
    public postFtcSetup(ftcSetupRequestBody?: FtcSetupRequestBody, _options?: PromiseConfigurationOptions): Promise<FtcUrlResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postFtcSetup(ftcSetupRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Generates a one-time URL for identifying a member without requiring them to know their MydexID. Requires OAuth2.0 authentication.
     * Set up an identification URL.
     * @param [identifyRequestBody]
     */
    public postIdentifyWithHttpInfo(identifyRequestBody?: IdentifyRequestBody, _options?: PromiseConfigurationOptions): Promise<HttpInfo<IdentifyUrlResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postIdentifyWithHttpInfo(identifyRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Generates a one-time URL for identifying a member without requiring them to know their MydexID. Requires OAuth2.0 authentication.
     * Set up an identification URL.
     * @param [identifyRequestBody]
     */
    public postIdentify(identifyRequestBody?: IdentifyRequestBody, _options?: PromiseConfigurationOptions): Promise<IdentifyUrlResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postIdentify(identifyRequestBody, observableOptions);
        return result.toPromise();
    }


}



import { ObservableIdentifiersApi } from './ObservableAPI';

import { IdentifiersApiRequestFactory, IdentifiersApiResponseProcessor} from "../apis/IdentifiersApi";
export class PromiseIdentifiersApi {
    private api: ObservableIdentifiersApi

    public constructor(
        configuration: Configuration,
        requestFactory?: IdentifiersApiRequestFactory,
        responseProcessor?: IdentifiersApiResponseProcessor
    ) {
        this.api = new ObservableIdentifiersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the invitation data for a given invite code.
     * Fetch an invitation code and identifier auth data.
     * @param invite The invitation code
     */
    public getIdentifierInviteWithHttpInfo(invite: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<GetInviteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.getIdentifierInviteWithHttpInfo(invite, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieves the invitation data for a given invite code.
     * Fetch an invitation code and identifier auth data.
     * @param invite The invitation code
     */
    public getIdentifierInvite(invite: string, _options?: PromiseConfigurationOptions): Promise<GetInviteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.getIdentifierInvite(invite, observableOptions);
        return result.toPromise();
    }

    /**
     * Updates the status of a notification identifier.
     * Update the status of a notification.
     * @param [updateNotificationStatusRequestBody]
     */
    public patchNotifyStatusWithHttpInfo(updateNotificationStatusRequestBody?: UpdateNotificationStatusRequestBody, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CreateIdentifierResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.patchNotifyStatusWithHttpInfo(updateNotificationStatusRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Updates the status of a notification identifier.
     * Update the status of a notification.
     * @param [updateNotificationStatusRequestBody]
     */
    public patchNotifyStatus(updateNotificationStatusRequestBody?: UpdateNotificationStatusRequestBody, _options?: PromiseConfigurationOptions): Promise<CreateIdentifierResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.patchNotifyStatus(updateNotificationStatusRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Checks the status of an invitation without modifying it.
     * Check the status of an invite.
     * @param [inviteStatusRequestBody]
     */
    public postInviteStatusWithHttpInfo(inviteStatusRequestBody?: InviteStatusRequestBody, _options?: PromiseConfigurationOptions): Promise<HttpInfo<InviteStatusResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postInviteStatusWithHttpInfo(inviteStatusRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Checks the status of an invitation without modifying it.
     * Check the status of an invite.
     * @param [inviteStatusRequestBody]
     */
    public postInviteStatus(inviteStatusRequestBody?: InviteStatusRequestBody, _options?: PromiseConfigurationOptions): Promise<InviteStatusResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postInviteStatus(inviteStatusRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Sends a notification (email or SMS) to a member using their identifier for authentication.
     * Send a notification to a member via its identifier.
     * @param [notifyMemberRequestBody]
     */
    public postNotifyMemberViaIdentifierWithHttpInfo(notifyMemberRequestBody?: NotifyMemberRequestBody, _options?: PromiseConfigurationOptions): Promise<HttpInfo<CreateIdentifierResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postNotifyMemberViaIdentifierWithHttpInfo(notifyMemberRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Sends a notification (email or SMS) to a member using their identifier for authentication.
     * Send a notification to a member via its identifier.
     * @param [notifyMemberRequestBody]
     */
    public postNotifyMemberViaIdentifier(notifyMemberRequestBody?: NotifyMemberRequestBody, _options?: PromiseConfigurationOptions): Promise<CreateIdentifierResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postNotifyMemberViaIdentifier(notifyMemberRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Stores an invitation code and sends an invitation to the member via their identifier.
     * Store an invitation code and send notification.
     * @param [inviteRequestBody]
     */
    public postStoreAndSendIdentifierInviteWithHttpInfo(inviteRequestBody?: InviteRequestBody, _options?: PromiseConfigurationOptions): Promise<HttpInfo<GetInviteResponse>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postStoreAndSendIdentifierInviteWithHttpInfo(inviteRequestBody, observableOptions);
        return result.toPromise();
    }

    /**
     * Stores an invitation code and sends an invitation to the member via their identifier.
     * Store an invitation code and send notification.
     * @param [inviteRequestBody]
     */
    public postStoreAndSendIdentifierInvite(inviteRequestBody?: InviteRequestBody, _options?: PromiseConfigurationOptions): Promise<GetInviteResponse> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.postStoreAndSendIdentifierInvite(inviteRequestBody, observableOptions);
        return result.toPromise();
    }


}



import { ObservableMyAccountApi } from './ObservableAPI';

import { MyAccountApiRequestFactory, MyAccountApiResponseProcessor} from "../apis/MyAccountApi";
export class PromiseMyAccountApi {
    private api: ObservableMyAccountApi

    public constructor(
        configuration: Configuration,
        requestFactory?: MyAccountApiRequestFactory,
        responseProcessor?: MyAccountApiResponseProcessor
    ) {
        this.api = new ObservableMyAccountApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the MydexID associated with a MyAccount SVT.
     * Check if a MyAccount SVT has an associated MydexID.
     * @param svt The MyAccount security verification token
     */
    public getMydexIdFromMyAccountSvtWithHttpInfo(svt: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<string>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.getMydexIdFromMyAccountSvtWithHttpInfo(svt, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieves the MydexID associated with a MyAccount SVT.
     * Check if a MyAccount SVT has an associated MydexID.
     * @param svt The MyAccount security verification token
     */
    public getMydexIdFromMyAccountSvt(svt: string, _options?: PromiseConfigurationOptions): Promise<string> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.getMydexIdFromMyAccountSvt(svt, observableOptions);
        return result.toPromise();
    }


}



import { ObservableScotAccountApi } from './ObservableAPI';

import { ScotAccountApiRequestFactory, ScotAccountApiResponseProcessor} from "../apis/ScotAccountApi";
export class PromiseScotAccountApi {
    private api: ObservableScotAccountApi

    public constructor(
        configuration: Configuration,
        requestFactory?: ScotAccountApiRequestFactory,
        responseProcessor?: ScotAccountApiResponseProcessor
    ) {
        this.api = new ObservableScotAccountApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the MydexID associated with a ScotAccount GUID.
     * Check if a ScotAccount sub GUID has an associated MydexID.
     * @param sub The ScotAccount GUID
     */
    public getMydexIdFromScotAccountSubWithHttpInfo(sub: string, _options?: PromiseConfigurationOptions): Promise<HttpInfo<string>> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.getMydexIdFromScotAccountSubWithHttpInfo(sub, observableOptions);
        return result.toPromise();
    }

    /**
     * Retrieves the MydexID associated with a ScotAccount GUID.
     * Check if a ScotAccount sub GUID has an associated MydexID.
     * @param sub The ScotAccount GUID
     */
    public getMydexIdFromScotAccountSub(sub: string, _options?: PromiseConfigurationOptions): Promise<string> {
        const observableOptions = wrapOptions(_options);
        const result = this.api.getMydexIdFromScotAccountSub(sub, observableOptions);
        return result.toPromise();
    }


}



