export type Github = {
    readonly totalCount?:        number;
    readonly incompleteResults?: boolean;
    readonly items?:             Item[];
}

export type Item = {
    readonly login?:             string;
    readonly id?:                number;
    readonly nodeID?:            string;
    readonly avatar_url?:         string;
    readonly gravatarID?:        string;
    readonly url?:               string;
    readonly htmlURL?:           string;
    readonly followersURL?:      string;
    readonly followingURL?:      string;
    readonly gistsURL?:          string;
    readonly starredURL?:        string;
    readonly subscriptionsURL?:  string;
    readonly organizationsURL?:  string;
    readonly reposURL?:          string;
    readonly eventsURL?:         string;
    readonly receivedEventsURL?: string;
    readonly type?:              Type;
    readonly userViewType?:      "public";
    readonly siteAdmin?:         boolean;
    readonly score?:             number;
}

export type Type = "Organization" | "User";
