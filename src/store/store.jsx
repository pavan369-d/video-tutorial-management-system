import {configureStore} from "@reduxjs/toolkit"
import videoSlicer from "../slicers/slicers"

export default configureStore({
    reducer:videoSlicer
})