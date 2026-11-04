export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type ParentStackParamList = {
  ChildrenList: undefined;
  AddChild: undefined;
  ActivitiesList: { childId: string; childName: string };
  ActivityForm: { childId: string };
  ApprovalQueue: undefined;
  ScreenTimeBalance: { childId: string; childName: string };
};

export type ChildStackParamList = {
  ChildActivities: undefined;
};
