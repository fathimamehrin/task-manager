import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { db } from "../../services/firebase";

/* ================= CREATE ================= */
export const addTask = createAsyncThunk(
  "tasks/addTask",
  async ({ userId, task }) => {
    const ref = await addDoc(collection(db, "tasks"), {
      ...task,
      userId,
    });

    return { id: ref.id, ...task, userId };
  }
);

/* ================= DELETE ================= */
export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async ({ taskId }) => {
    await deleteDoc(doc(db, "tasks", taskId));
    return taskId;
  }
);

/* ================= UPDATE ================= */
export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async ({ taskId, data }) => {
    await updateDoc(doc(db, "tasks", taskId), data);
    return { taskId, data };
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    list: [],
  },

  reducers: {
    // 🔥 REAL-TIME REPLACEMENT ACTION
    setTasks: (state, action) => {
      state.list = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(addTask.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        state.list = state.list.filter((t) => t.id !== action.payload);
      })

      .addCase(updateTask.fulfilled, (state, action) => {
        const { taskId, data } = action.payload;
        const index = state.list.findIndex((t) => t.id === taskId);
        if (index !== -1) {
          state.list[index] = { ...state.list[index], ...data };
        }
      });
  },
});

export const { setTasks } = taskSlice.actions;
export default taskSlice.reducer;