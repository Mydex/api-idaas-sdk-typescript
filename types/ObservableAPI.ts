import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions, mergeConfiguration } from '../configuration'
import type { Middleware } from '../middleware';
import { Observable, of, from } from '../rxjsStub';
import {mergeMap, map} from  '../rxjsStub';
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

import { ConnectionsApiRequestFactory, ConnectionsApiResponseProcessor} from "../apis/ConnectionsApi";
export class ObservableConnectionsApi {
    private requestFactory: ConnectionsApiRequestFactory;
    private responseProcessor: ConnectionsApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ConnectionsApiRequestFactory,
        responseProcessor?: ConnectionsApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ConnectionsApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ConnectionsApiResponseProcessor();
    }

    /**
     * Generates a one-time URL for a member to complete First Time Connection. Requires OAuth2.0 authentication.
     * Set up a First Time Connection URL.
     * @param [ftcSetupRequestBody]
     */
    public postFtcSetupWithHttpInfo(ftcSetupRequestBody?: FtcSetupRequestBody, _options?: ConfigurationOptions): Observable<HttpInfo<FtcUrlResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.postFtcSetup(ftcSetupRequestBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.postFtcSetupWithHttpInfo(rsp)));
            }));
    }

    /**
     * Generates a one-time URL for a member to complete First Time Connection. Requires OAuth2.0 authentication.
     * Set up a First Time Connection URL.
     * @param [ftcSetupRequestBody]
     */
    public postFtcSetup(ftcSetupRequestBody?: FtcSetupRequestBody, _options?: ConfigurationOptions): Observable<FtcUrlResponse> {
        return this.postFtcSetupWithHttpInfo(ftcSetupRequestBody, _options).pipe(map((apiResponse: HttpInfo<FtcUrlResponse>) => apiResponse.data));
    }

    /**
     * Generates a one-time URL for identifying a member without requiring them to know their MydexID. Requires OAuth2.0 authentication.
     * Set up an identification URL.
     * @param [identifyRequestBody]
     */
    public postIdentifyWithHttpInfo(identifyRequestBody?: IdentifyRequestBody, _options?: ConfigurationOptions): Observable<HttpInfo<IdentifyUrlResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.postIdentify(identifyRequestBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.postIdentifyWithHttpInfo(rsp)));
            }));
    }

    /**
     * Generates a one-time URL for identifying a member without requiring them to know their MydexID. Requires OAuth2.0 authentication.
     * Set up an identification URL.
     * @param [identifyRequestBody]
     */
    public postIdentify(identifyRequestBody?: IdentifyRequestBody, _options?: ConfigurationOptions): Observable<IdentifyUrlResponse> {
        return this.postIdentifyWithHttpInfo(identifyRequestBody, _options).pipe(map((apiResponse: HttpInfo<IdentifyUrlResponse>) => apiResponse.data));
    }

}

import { IdentifiersApiRequestFactory, IdentifiersApiResponseProcessor} from "../apis/IdentifiersApi";
export class ObservableIdentifiersApi {
    private requestFactory: IdentifiersApiRequestFactory;
    private responseProcessor: IdentifiersApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: IdentifiersApiRequestFactory,
        responseProcessor?: IdentifiersApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new IdentifiersApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new IdentifiersApiResponseProcessor();
    }

    /**
     * Retrieves the invitation data for a given invite code.
     * Fetch an invitation code and identifier auth data.
     * @param invite The invitation code
     */
    public getIdentifierInviteWithHttpInfo(invite: string, _options?: ConfigurationOptions): Observable<HttpInfo<GetInviteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getIdentifierInvite(invite, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getIdentifierInviteWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieves the invitation data for a given invite code.
     * Fetch an invitation code and identifier auth data.
     * @param invite The invitation code
     */
    public getIdentifierInvite(invite: string, _options?: ConfigurationOptions): Observable<GetInviteResponse> {
        return this.getIdentifierInviteWithHttpInfo(invite, _options).pipe(map((apiResponse: HttpInfo<GetInviteResponse>) => apiResponse.data));
    }

    /**
     * Updates the status of a notification identifier.
     * Update the status of a notification.
     * @param [updateNotificationStatusRequestBody]
     */
    public patchNotifyStatusWithHttpInfo(updateNotificationStatusRequestBody?: UpdateNotificationStatusRequestBody, _options?: ConfigurationOptions): Observable<HttpInfo<CreateIdentifierResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.patchNotifyStatus(updateNotificationStatusRequestBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.patchNotifyStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Updates the status of a notification identifier.
     * Update the status of a notification.
     * @param [updateNotificationStatusRequestBody]
     */
    public patchNotifyStatus(updateNotificationStatusRequestBody?: UpdateNotificationStatusRequestBody, _options?: ConfigurationOptions): Observable<CreateIdentifierResponse> {
        return this.patchNotifyStatusWithHttpInfo(updateNotificationStatusRequestBody, _options).pipe(map((apiResponse: HttpInfo<CreateIdentifierResponse>) => apiResponse.data));
    }

    /**
     * Checks the status of an invitation without modifying it.
     * Check the status of an invite.
     * @param [inviteStatusRequestBody]
     */
    public postInviteStatusWithHttpInfo(inviteStatusRequestBody?: InviteStatusRequestBody, _options?: ConfigurationOptions): Observable<HttpInfo<InviteStatusResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.postInviteStatus(inviteStatusRequestBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.postInviteStatusWithHttpInfo(rsp)));
            }));
    }

    /**
     * Checks the status of an invitation without modifying it.
     * Check the status of an invite.
     * @param [inviteStatusRequestBody]
     */
    public postInviteStatus(inviteStatusRequestBody?: InviteStatusRequestBody, _options?: ConfigurationOptions): Observable<InviteStatusResponse> {
        return this.postInviteStatusWithHttpInfo(inviteStatusRequestBody, _options).pipe(map((apiResponse: HttpInfo<InviteStatusResponse>) => apiResponse.data));
    }

    /**
     * Sends a notification (email or SMS) to a member using their identifier for authentication.
     * Send a notification to a member via its identifier.
     * @param [notifyMemberRequestBody]
     */
    public postNotifyMemberViaIdentifierWithHttpInfo(notifyMemberRequestBody?: NotifyMemberRequestBody, _options?: ConfigurationOptions): Observable<HttpInfo<CreateIdentifierResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.postNotifyMemberViaIdentifier(notifyMemberRequestBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.postNotifyMemberViaIdentifierWithHttpInfo(rsp)));
            }));
    }

    /**
     * Sends a notification (email or SMS) to a member using their identifier for authentication.
     * Send a notification to a member via its identifier.
     * @param [notifyMemberRequestBody]
     */
    public postNotifyMemberViaIdentifier(notifyMemberRequestBody?: NotifyMemberRequestBody, _options?: ConfigurationOptions): Observable<CreateIdentifierResponse> {
        return this.postNotifyMemberViaIdentifierWithHttpInfo(notifyMemberRequestBody, _options).pipe(map((apiResponse: HttpInfo<CreateIdentifierResponse>) => apiResponse.data));
    }

    /**
     * Stores an invitation code and sends an invitation to the member via their identifier.
     * Store an invitation code and send notification.
     * @param [inviteRequestBody]
     */
    public postStoreAndSendIdentifierInviteWithHttpInfo(inviteRequestBody?: InviteRequestBody, _options?: ConfigurationOptions): Observable<HttpInfo<GetInviteResponse>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.postStoreAndSendIdentifierInvite(inviteRequestBody, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.postStoreAndSendIdentifierInviteWithHttpInfo(rsp)));
            }));
    }

    /**
     * Stores an invitation code and sends an invitation to the member via their identifier.
     * Store an invitation code and send notification.
     * @param [inviteRequestBody]
     */
    public postStoreAndSendIdentifierInvite(inviteRequestBody?: InviteRequestBody, _options?: ConfigurationOptions): Observable<GetInviteResponse> {
        return this.postStoreAndSendIdentifierInviteWithHttpInfo(inviteRequestBody, _options).pipe(map((apiResponse: HttpInfo<GetInviteResponse>) => apiResponse.data));
    }

}

import { MyAccountApiRequestFactory, MyAccountApiResponseProcessor} from "../apis/MyAccountApi";
export class ObservableMyAccountApi {
    private requestFactory: MyAccountApiRequestFactory;
    private responseProcessor: MyAccountApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: MyAccountApiRequestFactory,
        responseProcessor?: MyAccountApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new MyAccountApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new MyAccountApiResponseProcessor();
    }

    /**
     * Retrieves the MydexID associated with a MyAccount SVT.
     * Check if a MyAccount SVT has an associated MydexID.
     * @param svt The MyAccount security verification token
     */
    public getMydexIdFromMyAccountSvtWithHttpInfo(svt: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getMydexIdFromMyAccountSvt(svt, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getMydexIdFromMyAccountSvtWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieves the MydexID associated with a MyAccount SVT.
     * Check if a MyAccount SVT has an associated MydexID.
     * @param svt The MyAccount security verification token
     */
    public getMydexIdFromMyAccountSvt(svt: string, _options?: ConfigurationOptions): Observable<string> {
        return this.getMydexIdFromMyAccountSvtWithHttpInfo(svt, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

}

import { ScotAccountApiRequestFactory, ScotAccountApiResponseProcessor} from "../apis/ScotAccountApi";
export class ObservableScotAccountApi {
    private requestFactory: ScotAccountApiRequestFactory;
    private responseProcessor: ScotAccountApiResponseProcessor;
    private configuration: Configuration;

    public constructor(
        configuration: Configuration,
        requestFactory?: ScotAccountApiRequestFactory,
        responseProcessor?: ScotAccountApiResponseProcessor
    ) {
        this.configuration = configuration;
        this.requestFactory = requestFactory || new ScotAccountApiRequestFactory(configuration);
        this.responseProcessor = responseProcessor || new ScotAccountApiResponseProcessor();
    }

    /**
     * Retrieves the MydexID associated with a ScotAccount GUID.
     * Check if a ScotAccount sub GUID has an associated MydexID.
     * @param sub The ScotAccount GUID
     */
    public getMydexIdFromScotAccountSubWithHttpInfo(sub: string, _options?: ConfigurationOptions): Observable<HttpInfo<string>> {
        const _config = mergeConfiguration(this.configuration, _options);

        const requestContextPromise = this.requestFactory.getMydexIdFromScotAccountSub(sub, _config);
        // build promise chain
        let middlewarePreObservable = from<RequestContext>(requestContextPromise);
        for (const middleware of _config.middleware) {
            middlewarePreObservable = middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => middleware.pre(ctx)));
        }

        return middlewarePreObservable.pipe(mergeMap((ctx: RequestContext) => _config.httpApi.send(ctx))).
            pipe(mergeMap((response: ResponseContext) => {
                let middlewarePostObservable = of(response);
                for (const middleware of _config.middleware.reverse()) {
                    middlewarePostObservable = middlewarePostObservable.pipe(mergeMap((rsp: ResponseContext) => middleware.post(rsp)));
                }
                return middlewarePostObservable.pipe(map((rsp: ResponseContext) => this.responseProcessor.getMydexIdFromScotAccountSubWithHttpInfo(rsp)));
            }));
    }

    /**
     * Retrieves the MydexID associated with a ScotAccount GUID.
     * Check if a ScotAccount sub GUID has an associated MydexID.
     * @param sub The ScotAccount GUID
     */
    public getMydexIdFromScotAccountSub(sub: string, _options?: ConfigurationOptions): Observable<string> {
        return this.getMydexIdFromScotAccountSubWithHttpInfo(sub, _options).pipe(map((apiResponse: HttpInfo<string>) => apiResponse.data));
    }

}
