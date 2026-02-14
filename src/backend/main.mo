import List "mo:core/List";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  type Task = {
    id : Nat;
    title : Text;
    description : Text;
    reward : Nat;
    taskType : TaskType;
    isEnabled : Bool;
  };

  module Task {
    public func compare(task1 : Task, task2 : Task) : Order.Order {
      Nat.compare(task1.id, task2.id);
    };
  };

  type TaskType = {
    #micro;
    #ai;
    #freelancing;
    #noteSelling;
  };

  type Student = {
    balance : Nat;
    referrals : Nat;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let studentState = Map.empty<Principal, Student>();

  var nextTaskId = 0;
  let tasks = Map.empty<Nat, Task>();

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Admin panel functions
  public shared ({ caller }) func createTask(title : Text, description : Text, reward : Nat, taskType : TaskType) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create tasks");
    };
    let task : Task = {
      id = nextTaskId;
      title;
      description;
      reward;
      taskType;
      isEnabled = true;
    };
    tasks.add(nextTaskId, task);
    nextTaskId += 1;
    task.id;
  };

  public shared ({ caller }) func updateTask(taskId : Nat, title : Text, description : Text, reward : Nat, taskType : TaskType) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update tasks");
    };

    let task = switch (tasks.get(taskId)) {
      case (null) { Runtime.trap("Task not found") };
      case (?task) { task };
    };

    let updatedTask : Task = {
      task with
      title;
      description;
      reward;
      taskType;
    };

    tasks.add(taskId, updatedTask);
  };

  public shared ({ caller }) func toggleTaskEnable(taskId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can enable/disable tasks");
    };

    let task = switch (tasks.get(taskId)) {
      case (null) { Runtime.trap("Task not found") };
      case (?task) { task };
    };

    let updatedTask : Task = {
      task with
      isEnabled = not task.isEnabled;
    };

    tasks.add(taskId, updatedTask);
  };

  public query ({ caller }) func listTasks() : async [Task] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can list tasks");
    };
    let filteredTasks = tasks.values().toArray().filter(
      func(task) {
        task.isEnabled;
      }
    );
    filteredTasks.sort();
  };

  public query ({ caller }) func getStudentBalance(student : Principal) : async Nat {
    if (caller != student and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own balance");
    };
    switch (studentState.get(student)) {
      case (null) { 0 };
      case (?state) { state.balance };
    };
  };

  public query ({ caller }) func getLeaderboard() : async [(Principal, Nat)] {
    let empty : [(Principal, Nat)] = [];
    empty;
  };

  public query ({ caller }) func getTotalEarnings() : async Nat {
    0;
  };
};
