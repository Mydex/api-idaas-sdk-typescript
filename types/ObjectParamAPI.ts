import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions } from '../configuration'
import type { Middleware } from '../middleware';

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

import { ObservableConnectionsApi } from "./ObservableAPI";
import { ConnectionsApiRequestFactory, ConnectionsApiResponseProcessor} from "../apis/ConnectionsApi";

export interface ConnectionsApiPostFtcSetupRequest {
    /**
     * 
     * @type FtcSetupRequestBody
     * @memberof ConnectionsApipostFtcSetup
     */
    ftcSetupRequestBody?: FtcSetupRequestBody
}

export interface ConnectionsApiPostIdentifyRequest {
    /**
     * 
     * @type IdentifyRequestBody
     * @memberof ConnectionsApipostIdentify
     */
    identifyRequestBody?: IdentifyRequestBody
}

export class ObjectConnectionsApi {
    private api: ObservableConnectionsApi

    public constructor(configuration: Configuration, requestFactory?: ConnectionsApiRequestFactory, responseProcessor?: ConnectionsApiResponseProcessor) {
        this.api = new ObservableConnectionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Generates a one-time URL for a member to complete First Time Connection. Requires OAuth2.0 authentication.
     * Set up a First Time Connection URL.
     * @param param the request object
     */
    public postFtcSetupWithHttpInfo(param: ConnectionsApiPostFtcSetupRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<FtcUrlResponse>> {
        return this.api.postFtcSetupWithHttpInfo(param.ftcSetupRequestBody,  options).toPromise();
    }

    /**
     * Generates a one-time URL for a member to complete First Time Connection. Requires OAuth2.0 authentication.
     * Set up a First Time Connection URL.
     * @param param the request object
     */
    public postFtcSetup(param: ConnectionsApiPostFtcSetupRequest = {}, options?: ConfigurationOptions): Promise<FtcUrlResponse> {
        return this.api.postFtcSetup(param.ftcSetupRequestBody,  options).toPromise();
    }

    /**
     * Generates a one-time URL for identifying a member without requiring them to know their MydexID. Requires OAuth2.0 authentication.
     * Set up an identification URL.
     * @param param the request object
     */
    public postIdentifyWithHttpInfo(param: ConnectionsApiPostIdentifyRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<IdentifyUrlResponse>> {
        return this.api.postIdentifyWithHttpInfo(param.identifyRequestBody,  options).toPromise();
    }

    /**
     * Generates a one-time URL for identifying a member without requiring them to know their MydexID. Requires OAuth2.0 authentication.
     * Set up an identification URL.
     * @param param the request object
     */
    public postIdentify(param: ConnectionsApiPostIdentifyRequest = {}, options?: ConfigurationOptions): Promise<IdentifyUrlResponse> {
        return this.api.postIdentify(param.identifyRequestBody,  options).toPromise();
    }

}

import { ObservableIdentifiersApi } from "./ObservableAPI";
import { IdentifiersApiRequestFactory, IdentifiersApiResponseProcessor} from "../apis/IdentifiersApi";

export interface IdentifiersApiGetIdentifierInviteRequest {
    /**
     * The invitation code
     * Defaults to: undefined
     * @type string
     * @memberof IdentifiersApigetIdentifierInvite
     */
    invite: string
}

export interface IdentifiersApiPatchNotifyStatusRequest {
    /**
     * 
     * @type UpdateNotificationStatusRequestBody
     * @memberof IdentifiersApipatchNotifyStatus
     */
    updateNotificationStatusRequestBody?: UpdateNotificationStatusRequestBody
}

export interface IdentifiersApiPostInviteStatusRequest {
    /**
     * 
     * @type InviteStatusRequestBody
     * @memberof IdentifiersApipostInviteStatus
     */
    inviteStatusRequestBody?: InviteStatusRequestBody
}

export interface IdentifiersApiPostNotifyMemberViaIdentifierRequest {
    /**
     * 
     * @type NotifyMemberRequestBody
     * @memberof IdentifiersApipostNotifyMemberViaIdentifier
     */
    notifyMemberRequestBody?: NotifyMemberRequestBody
}

export interface IdentifiersApiPostStoreAndSendIdentifierInviteRequest {
    /**
     * 
     * @type InviteRequestBody
     * @memberof IdentifiersApipostStoreAndSendIdentifierInvite
     */
    inviteRequestBody?: InviteRequestBody
}

export class ObjectIdentifiersApi {
    private api: ObservableIdentifiersApi

    public constructor(configuration: Configuration, requestFactory?: IdentifiersApiRequestFactory, responseProcessor?: IdentifiersApiResponseProcessor) {
        this.api = new ObservableIdentifiersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the invitation data for a given invite code.
     * Fetch an invitation code and identifier auth data.
     * @param param the request object
     */
    public getIdentifierInviteWithHttpInfo(param: IdentifiersApiGetIdentifierInviteRequest, options?: ConfigurationOptions): Promise<HttpInfo<GetInviteResponse>> {
        return this.api.getIdentifierInviteWithHttpInfo(param.invite,  options).toPromise();
    }

    /**
     * Retrieves the invitation data for a given invite code.
     * Fetch an invitation code and identifier auth data.
     * @param param the request object
     */
    public getIdentifierInvite(param: IdentifiersApiGetIdentifierInviteRequest, options?: ConfigurationOptions): Promise<GetInviteResponse> {
        return this.api.getIdentifierInvite(param.invite,  options).toPromise();
    }

    /**
     * Updates the status of a notification identifier.
     * Update the status of a notification.
     * @param param the request object
     */
    public patchNotifyStatusWithHttpInfo(param: IdentifiersApiPatchNotifyStatusRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<CreateIdentifierResponse>> {
        return this.api.patchNotifyStatusWithHttpInfo(param.updateNotificationStatusRequestBody,  options).toPromise();
    }

    /**
     * Updates the status of a notification identifier.
     * Update the status of a notification.
     * @param param the request object
     */
    public patchNotifyStatus(param: IdentifiersApiPatchNotifyStatusRequest = {}, options?: ConfigurationOptions): Promise<CreateIdentifierResponse> {
        return this.api.patchNotifyStatus(param.updateNotificationStatusRequestBody,  options).toPromise();
    }

    /**
     * Checks the status of an invitation without modifying it.
     * Check the status of an invite.
     * @param param the request object
     */
    public postInviteStatusWithHttpInfo(param: IdentifiersApiPostInviteStatusRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<InviteStatusResponse>> {
        return this.api.postInviteStatusWithHttpInfo(param.inviteStatusRequestBody,  options).toPromise();
    }

    /**
     * Checks the status of an invitation without modifying it.
     * Check the status of an invite.
     * @param param the request object
     */
    public postInviteStatus(param: IdentifiersApiPostInviteStatusRequest = {}, options?: ConfigurationOptions): Promise<InviteStatusResponse> {
        return this.api.postInviteStatus(param.inviteStatusRequestBody,  options).toPromise();
    }

    /**
     * Sends a notification (email or SMS) to a member using their identifier for authentication.
     * Send a notification to a member via its identifier.
     * @param param the request object
     */
    public postNotifyMemberViaIdentifierWithHttpInfo(param: IdentifiersApiPostNotifyMemberViaIdentifierRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<CreateIdentifierResponse>> {
        return this.api.postNotifyMemberViaIdentifierWithHttpInfo(param.notifyMemberRequestBody,  options).toPromise();
    }

    /**
     * Sends a notification (email or SMS) to a member using their identifier for authentication.
     * Send a notification to a member via its identifier.
     * @param param the request object
     */
    public postNotifyMemberViaIdentifier(param: IdentifiersApiPostNotifyMemberViaIdentifierRequest = {}, options?: ConfigurationOptions): Promise<CreateIdentifierResponse> {
        return this.api.postNotifyMemberViaIdentifier(param.notifyMemberRequestBody,  options).toPromise();
    }

    /**
     * Stores an invitation code and sends an invitation to the member via their identifier.
     * Store an invitation code and send notification.
     * @param param the request object
     */
    public postStoreAndSendIdentifierInviteWithHttpInfo(param: IdentifiersApiPostStoreAndSendIdentifierInviteRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<GetInviteResponse>> {
        return this.api.postStoreAndSendIdentifierInviteWithHttpInfo(param.inviteRequestBody,  options).toPromise();
    }

    /**
     * Stores an invitation code and sends an invitation to the member via their identifier.
     * Store an invitation code and send notification.
     * @param param the request object
     */
    public postStoreAndSendIdentifierInvite(param: IdentifiersApiPostStoreAndSendIdentifierInviteRequest = {}, options?: ConfigurationOptions): Promise<GetInviteResponse> {
        return this.api.postStoreAndSendIdentifierInvite(param.inviteRequestBody,  options).toPromise();
    }

}

import { ObservableMyAccountApi } from "./ObservableAPI";
import { MyAccountApiRequestFactory, MyAccountApiResponseProcessor} from "../apis/MyAccountApi";

export interface MyAccountApiGetMydexIdFromMyAccountSvtRequest {
    /**
     * The MyAccount security verification token
     * Defaults to: undefined
     * @type string
     * @memberof MyAccountApigetMydexIdFromMyAccountSvt
     */
    svt: string
}

export class ObjectMyAccountApi {
    private api: ObservableMyAccountApi

    public constructor(configuration: Configuration, requestFactory?: MyAccountApiRequestFactory, responseProcessor?: MyAccountApiResponseProcessor) {
        this.api = new ObservableMyAccountApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the MydexID associated with a MyAccount SVT.
     * Check if a MyAccount SVT has an associated MydexID.
     * @param param the request object
     */
    public getMydexIdFromMyAccountSvtWithHttpInfo(param: MyAccountApiGetMydexIdFromMyAccountSvtRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.getMydexIdFromMyAccountSvtWithHttpInfo(param.svt,  options).toPromise();
    }

    /**
     * Retrieves the MydexID associated with a MyAccount SVT.
     * Check if a MyAccount SVT has an associated MydexID.
     * @param param the request object
     */
    public getMydexIdFromMyAccountSvt(param: MyAccountApiGetMydexIdFromMyAccountSvtRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.getMydexIdFromMyAccountSvt(param.svt,  options).toPromise();
    }

}

import { ObservableScotAccountApi } from "./ObservableAPI";
import { ScotAccountApiRequestFactory, ScotAccountApiResponseProcessor} from "../apis/ScotAccountApi";

export interface ScotAccountApiGetMydexIdFromScotAccountSubRequest {
    /**
     * The ScotAccount GUID
     * Defaults to: undefined
     * @type string
     * @memberof ScotAccountApigetMydexIdFromScotAccountSub
     */
    sub: string
}

export class ObjectScotAccountApi {
    private api: ObservableScotAccountApi

    public constructor(configuration: Configuration, requestFactory?: ScotAccountApiRequestFactory, responseProcessor?: ScotAccountApiResponseProcessor) {
        this.api = new ObservableScotAccountApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the MydexID associated with a ScotAccount GUID.
     * Check if a ScotAccount sub GUID has an associated MydexID.
     * @param param the request object
     */
    public getMydexIdFromScotAccountSubWithHttpInfo(param: ScotAccountApiGetMydexIdFromScotAccountSubRequest, options?: ConfigurationOptions): Promise<HttpInfo<string>> {
        return this.api.getMydexIdFromScotAccountSubWithHttpInfo(param.sub,  options).toPromise();
    }

    /**
     * Retrieves the MydexID associated with a ScotAccount GUID.
     * Check if a ScotAccount sub GUID has an associated MydexID.
     * @param param the request object
     */
    public getMydexIdFromScotAccountSub(param: ScotAccountApiGetMydexIdFromScotAccountSubRequest, options?: ConfigurationOptions): Promise<string> {
        return this.api.getMydexIdFromScotAccountSub(param.sub,  options).toPromise();
    }

}
