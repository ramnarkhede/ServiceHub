import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAllServices } from "./serviceAPI";

export const fetchServices = createAsyncThunk(
    "services/fetch",

    async (_, thunkAPI) => {

        try{

            const response =
            await getAllServices();

            return response.data.services;

        }

        catch(error){

            return thunkAPI.rejectWithValue(
                error.response?.data?.message
            );

        }

    }

);