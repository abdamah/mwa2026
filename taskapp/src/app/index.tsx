import { Ionicons } from "@react-native-vector-icons/ionicons";

import { useState } from "react";

import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

type Task = {
  id: number;

  title: string;

  description: string;

  category: string;

  completed: boolean;
};

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,

      title: "Dentist appointment",

      description: "Routine checkup at 10 AM.",

      category: "Personal",

      completed: false,
    },

    {
      id: 2,

      title: "Budget review",

      description: "Check monthly expenses and update the sheet.",

      category: "Work",

      completed: false,
    },

    {
      id: 3,

      title: "Buy birthday gift",

      description: "Get something special for Sarah.",

      category: "Shop",

      completed: true,
    },

    {
      id: 4,

      title: "Prepare for meeting",

      description: "Review the slides for Monday sync.",

      category: "Work",

      completed: false,
    },
  ]);

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [status, setStatus] = useState("All");

  const [showAdd, setShowAdd] = useState(false);

  const [newTask, setNewTask] = useState("");

  const completedCount = tasks.filter((task) => task.completed).length;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title

      .toLowerCase()

      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || task.category === category;

    const matchesStatus =
      status === "All" ||
      (status === "Completed" && task.completed) ||
      (status === "Pending" && !task.completed);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Add task

  const addTask = () => {
    if (!newTask.trim()) {
      Alert.alert("Task required", "Please enter a task name.");

      return;
    }

    const task: Task = {
      id: Date.now(),

      title: newTask.trim(),

      description: "New task",

      category: "Personal",

      completed: false,
    };

    setTasks((previous) => [...previous, task]);

    setNewTask("");

    setShowAdd(false);

    setCategory("All");

    setStatus("All");

    setSearch("");
  };

  // Toggle completion

  const toggleTask = (id: number) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Delete confirmation

  const deleteTask = (id: number) => {
    Alert.alert("Delete Task", "Are you sure you want to delete this task?", [
      {
        text: "Cancel",

        style: "cancel",
      },

      {
        text: "Delete",

        style: "destructive",

        onPress: () => {
          setTasks((previous) => previous.filter((task) => task.id !== id));
        },
      },
    ]);
  };

  // Cancel adding

  const cancelAdd = () => {
    setShowAdd(false);

    setNewTask("");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        // Add offset if you have a navigation header (e.g., 60–100)

        keyboardVerticalOffset={Platform.OS === "android" ? 95 : 0}
      >
        <View style={styles.content}>
          {/* Header */}

          <Text style={styles.heading}>Today's Tasks</Text>

          <Text style={styles.date}>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",

              month: "long",

              day: "numeric",
            })}
          </Text>

          {/* Progress */}

          <View style={styles.progress}>
            <View>
              <Text style={styles.progressLabel}>Your progress</Text>

              <Text style={styles.progressValue}>
                {completedCount} / {tasks.length} Completed
              </Text>
            </View>

            <Text style={styles.progressIcon}>✓</Text>
          </View>

          {/* Search */}

          <TextInput
            placeholder="⌕  Search tasks..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
            style={styles.search}
          />

          {/* Category filters */}

          <View style={styles.filters}>
            {["All", "Work", "Personal", "Shop"].map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setCategory(item)}
                style={[
                  styles.filter,

                  category === item && styles.activeFilter,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,

                    category === item && styles.activeFilterText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Status filters */}

          <View style={styles.statusFilters}>
            {["All", "Pending", "Completed"].map((item) => (
              <TouchableOpacity key={item} onPress={() => setStatus(item)}>
                <Text
                  style={[
                    styles.statusText,

                    status === item && styles.activeStatus,
                  ]}
                >
                  {item}
                </Text>

                {status === item && <View style={styles.underline} />}
              </TouchableOpacity>
            ))}
          </View>

          {/* Task list */}

          <FlatList
            data={filteredTasks}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <Text style={styles.empty}>No tasks found.</Text>
            }
            renderItem={({ item }) => (
              <View style={styles.card}>
                {/* Checkbox */}

                <TouchableOpacity
                  onPress={() => toggleTask(item.id)}
                  style={[styles.checkbox, item.completed && styles.checked]}
                >
                  {item.completed && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>

                {/* Task details */}

                <TouchableOpacity
                  onPress={() => toggleTask(item.id)}
                  style={styles.taskDetails}
                >
                  <Text
                    style={[
                      styles.taskTitle,

                      item.completed && styles.completedTitle,
                    ]}
                  >
                    {item.title}
                  </Text>

                  <Text style={styles.description}>{item.description}</Text>
                </TouchableOpacity>

                {/* Delete */}

                <TouchableOpacity
                  onPress={() => deleteTask(item.id)}
                  hitSlop={10}
                  style={styles.deleteButton}
                >
                  <Text style={styles.deleteIcon}>
                    <Ionicons
                      name="trash-outline"
                      style={styles.deleteIcon}
                      color={styles.deleteIconColor.color}
                    />
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />

          {/* Add task form */}

          {showAdd && (
            <View style={styles.addContainer}>
              <TextInput
                placeholder="Enter task name..."
                placeholderTextColor="#94A3B8"
                value={newTask}
                onChangeText={setNewTask}
                style={styles.addInput}
                autoFocus
                onSubmitEditing={addTask}
                returnKeyType="done"
              />

              <TouchableOpacity onPress={addTask} style={styles.saveButton}>
                <Text style={styles.saveText}>Save</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={cancelAdd} style={styles.cancelButton}>
                <Text style={styles.cancelText}>×</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Floating add button */}

          {!showAdd && (
            <TouchableOpacity
              onPress={() => setShowAdd(true)}
              style={styles.fab}
            >
              <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#F8FAFC",
  },

  content: {
    flex: 1,

    paddingHorizontal: 20,

    paddingTop: 15,
  },

  // Header

  heading: {
    fontSize: 25,

    fontWeight: "700",

    color: "#1E293B",
  },

  date: {
    fontSize: 13,

    color: "#94A3B8",

    marginTop: 4,

    marginBottom: 18,
  },

  // Progress

  progress: {
    backgroundColor: "#E6F5F3",

    padding: 16,

    borderRadius: 14,

    marginBottom: 18,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  progressLabel: {
    fontSize: 12,

    color: "#64748B",
  },

  progressValue: {
    fontSize: 19,

    fontWeight: "700",

    color: "#0D9488",

    marginTop: 5,
  },

  progressIcon: {
    fontSize: 25,

    color: "#0D9488",

    fontWeight: "700",
  },

  // Search

  search: {
    backgroundColor: "#FFFFFF",

    borderWidth: 1,

    borderColor: "#E2E8F0",

    borderRadius: 12,

    paddingHorizontal: 15,

    height: 46,

    fontSize: 14,

    marginBottom: 14,

    color: "#1E293B",
  },

  // Category filters

  filters: {
    flexDirection: "row",

    gap: 8,

    marginBottom: 22,
  },

  filter: {
    paddingHorizontal: 15,

    paddingVertical: 9,

    borderRadius: 20,

    borderWidth: 1,

    borderColor: "#E2E8F0",

    backgroundColor: "#FFFFFF",
  },

  activeFilter: {
    backgroundColor: "#0D9488",

    borderColor: "#0D9488",
  },

  filterText: {
    fontSize: 12,

    color: "#64748B",

    fontWeight: "500",
  },

  activeFilterText: {
    color: "#FFFFFF",
  },

  // Status filters

  statusFilters: {
    flexDirection: "row",

    gap: 22,

    marginBottom: 16,
  },

  statusText: {
    color: "#94A3B8",

    fontSize: 13,

    fontWeight: "600",
  },

  activeStatus: {
    color: "#0D9488",
  },

  underline: {
    height: 2,

    backgroundColor: "#0D9488",

    marginTop: 6,
  },

  // Task cards

  list: {
    paddingBottom: 100,
  },

  card: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: "#FFFFFF",

    borderRadius: 12,

    padding: 15,

    marginBottom: 12,

    borderLeftWidth: 3,

    borderLeftColor: "#0D9488",

    elevation: 2,

    shadowColor: "#000",

    shadowOpacity: 0.06,

    shadowRadius: 5,

    shadowOffset: { width: 0, height: 2 },
  },

  checkbox: {
    width: 20,

    height: 20,

    borderWidth: 1.5,

    borderColor: "#CBD5E1",

    borderRadius: 4,

    marginRight: 12,

    alignItems: "center",

    justifyContent: "center",
  },

  checked: {
    backgroundColor: "#0D9488",

    borderColor: "#0D9488",
  },

  checkmark: {
    color: "#FFFFFF",

    fontSize: 13,

    fontWeight: "700",
  },

  taskDetails: {
    flex: 1,
  },

  taskTitle: {
    fontSize: 14,

    fontWeight: "700",

    color: "#1E293B",
  },

  completedTitle: {
    textDecorationLine: "line-through",

    color: "#94A3B8",
  },

  description: {
    fontSize: 12,

    color: "#94A3B8",

    marginTop: 5,
  },

  deleteButton: {
    padding: 8,

    marginLeft: 8,
  },

  deleteIcon: {
    fontSize: 22,
  },

  deleteIconColor: {
    color: "#f53520",
  },

  empty: {
    textAlign: "center",

    color: "#94A3B8",

    marginTop: 40,

    fontSize: 14,
  },

  // Add task form

  addContainer: {
    flexDirection: "row",

    alignItems: "center",

    gap: 8,

    backgroundColor: "#FFFFFF",

    padding: 10,

    borderRadius: 14,

    marginBottom: 15,

    borderWidth: 1,

    borderColor: "#E2E8F0",
  },

  addInput: {
    flex: 1,

    minWidth: 0,

    height: 44,

    paddingHorizontal: 8,

    fontSize: 14,

    color: "#1E293B",
  },

  saveButton: {
    backgroundColor: "#0D9488",

    paddingHorizontal: 16,

    height: 42,

    borderRadius: 10,

    justifyContent: "center",

    alignItems: "center",
  },

  saveText: {
    color: "#FFFFFF",

    fontWeight: "600",

    fontSize: 13,
  },

  cancelButton: {
    width: 38,

    height: 38,

    borderRadius: 19,

    backgroundColor: "#F1F5F9",

    justifyContent: "center",

    alignItems: "center",
  },

  cancelText: {
    fontSize: 24,

    color: "#64748B",

    lineHeight: 28,
  },

  // Floating button

  fab: {
    position: "absolute",

    bottom: 25,

    right: 5,

    width: 54,

    height: 54,

    borderRadius: 27,

    backgroundColor: "#0D9488",

    justifyContent: "center",

    alignItems: "center",

    elevation: 5,
  },

  fabText: {
    fontSize: 30,

    color: "#FFFFFF",

    fontWeight: "300",

    marginTop: -3,
  },
});
