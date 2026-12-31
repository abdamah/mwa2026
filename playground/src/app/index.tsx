import { useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

//sync funciton

const add = (a: number, b: number) => a + b;
console.log(add(2, 3));

const sum = async (a: number, b: number): Promise<number> => a + b;

//async->await
const main = async () => {
  const result = await sum(3, 5);
  console.log(result);
};
main();

//then and catch

sum(6, 4).then((s) => console.log(s));

interface Task {
  id: number;
  title: string;
  isDone: boolean;
}

const listTasks: Task[] = [
  {
    id: 1,
    title: "Tasks 1",
    isDone: false,
  },
  {
    id: 2,
    title: "Tasks 2",
    isDone: true,
  },
];

const Index = () => {
  const [tasks, setTasks] = useState(listTasks);
  const [title, setTitle] = useState("");

  const deleteTask = (id: number) => {
    Alert.alert("Delete Task", "Are you sure to delete this task?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setTasks(tasks.filter((task) => task.id !== id)),
      },
    ]);
  };

  const toggleTask = (id: number) => {
    const upatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, isDone: !task.isDone } : task,
    );
    setTasks(upatedTasks);
  };

  const addTask = () => {
    if (title.trim() === "") {
      Alert.alert("Title can not be empty");
      return;
    }

    const newTask = {
      id: tasks.length + 1,
      title: title.trim(),
      isDone: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTitle("");
  };

  return (
    <View
      style={{
        padding: 20,
        gap: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        Task App
      </Text>

      <View
        style={{
          flexDirection: "row",
          gap: 10,
          alignItems: "center",
        }}
      >
        <InputText value={title} onChangeText={setTitle} />
        <TouchableOpacity
          style={{
            backgroundColor: "blue",
            padding: 20,
            borderRadius: 16,
            height: 80,
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={() => addTask()}
        >
          <Text
            style={{
              fontSize: 20,
              color: "#fff",
              fontWeight: "600",
            }}
          >
            +Add
          </Text>
        </TouchableOpacity>
      </View>
      <RenderTask
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </View>
  );
};

type InputTextProps = {
  value: string;
  onChangeText: (title: string) => void;
};

const InputText = ({ value, onChangeText }: InputTextProps) => {
  return (
    <TextInput
      style={{
        backgroundColor: "#fff",
        width: 300,
        height: 80,
        borderRadius: 16,
        fontSize: 24,
        paddingHorizontal: 10,
      }}
      autoCapitalize="none"
      autoCorrect={false}
      value={value}
      onChangeText={onChangeText}
    />
  );
};

interface RenderTaskProps {
  tasks: Task[];
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
}

const RenderTask = ({ tasks, deleteTask, toggleTask }: RenderTaskProps) => {
  return (
    <FlatList
      data={tasks}
      renderItem={({ item }) => (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#fff",
            height: 80,
            margin: 10,
            padding: 10,
            borderRadius: 10,
          }}
        >
          <Pressable
            key={item.id}
            style={{
              justifyContent: "space-between",
              alignItems: "center",

              flexDirection: "row",
              gap: 10,
            }}
            onPress={() => toggleTask(item.id)}
          >
            <Text
              style={{
                fontSize: 24,
              }}
            >
              {item.id}.
            </Text>
            <Text
              style={{
                fontSize: 24,
                textDecorationLine: item.isDone ? "line-through" : "none",
              }}
            >
              {item.title}
            </Text>
          </Pressable>
          <TouchableOpacity
            style={{
              backgroundColor: "red",
              padding: 20,
              borderRadius: 16,
            }}
            onPress={() => deleteTask(item.id)}
          >
            <Text
              style={{
                fontSize: 18,
                color: "#fff",
              }}
            >
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
};
export default Index;
