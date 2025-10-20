import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// get data from api
export const fetchTasks = createAsyncThunk("task/fetchTasks", async () => {
  const res = await fetch("http://localhost:5000/api/tasks/");
  return res.json();
});

//add data from api
export const addTask = createAsyncThunk("task/addTask", async (task) => {
  const res = await fetch("http://localhost:4000/tasks", {
    method: "POST",
    headers: {
      "Comtent-Type": "application/json",
    },
    body: JSON.stringify(task),
  });

  return res.json();
});

// Delete data from the api

export const deletetask = createAsyncThunk(
  "task/deletetask",
  async ({ taskId }) => {
    const res = await fetch(`http://localhost:4000/tasks/${taskId}`, {
      method: "DELETE",
    });

    return taskId;
  }
);

// update date

export const updateTask = createAsyncThunk(
  "task/updateTask",
  async ({ taskId, updatedTask }) => {
    const res = await fetch(`http://localhost:4000/tasks/${taskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedTask),
    });

    return res.json();
  }
);

const initialState = {
  tasks: [],
  status: "idle",
  error: null,
  editingTask: null,
  taskToedit: null,
};

export const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    setEditingTask: (state, action) => {
      (state.editingTask = true), (state.taskToedit = action.payload);
    },

    cleareEditin: (state) => {
      (state.editingTask = null), (state.taskToedit = null);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        (state.status = "loading"), (state.error = null);
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        (state.status = "success"),
          (state.error = null),
          (state.tasks = action.payload);
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        (state.status = "failer"), (state.error = action.error.message);
      })
      .addCase(addTask.fulfilled, (state, action) => {
        (state.status = "success"),
          (state.error = null),
          state.tasks.push(action.payload);
      })
      .addCase(deletetask.fulfilled, (state, action) => {
        (state.status = "success"),
          (state.error = null),
          (state.tasks = state.tasks.filter(
            (task) => task.id !== action.payload
          ));
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        (state.status = "success"), (state.error = null);
        const updatedTask = action.payload;
        const existingTask = state.tasks.find(
          (task) => task.id === updatedTask.id
        );
        if (existingTask) {
          (existingTask.title = updatedTask.title),
            (existingTask.priority = updatedTask.priority),
            (existingTask.dueDate = updatedTask.dueDate),
            (existingTask.status = updatedTask.status),
            (existingTask.completedAt = updatedTask.completedAt);
        }
        (state.editingTask = null), (state.taskToedit = null);
      });
  },
});

export const { setEditingTask, cleareEditin } = taskSlice.actions;
export default taskSlice.reducer;
