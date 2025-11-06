<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class ServiceController extends Controller
{
    // Store Data 
    public function store(Request $request)
    {
        $request->merge(['slug' => Str::slug($request->slug)]);
        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:services,slug',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $model = new Service();
        $model->title = $request->title;
        $model->short_desc = $request->short_desc;
        $model->slug = Str::slug($request->slug);
        $model->content = $request->content;
        $model->status = $request->status;
        $model->save();

        if ($request->imageId > 0) {
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $model->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/service/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(500, 600);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/service/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $model->image = $filename;
                $model->save();
            }
        }

        return response()->json([
            'status' => true,
            'message' => 'Service Added Successfully'
        ]);
    }

    // Get Service Data
    public function index()
    {
        $servic = Service::orderBy('created_at', 'DESC')->get();
        return response()->json([
            'status' => true,
            'data' => $servic
        ]);
    }

    // Update Service Data
    public function update(Request $request, $id)
    {
        $servic = Service::find($id);

        if ($servic == null) {
            return response()->json([
                'status' => false,
                'message' => 'Service Not Found'
            ]);
        }
        $request->merge(['slug' => Str::slug($request->slug)]);

        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:services,slug,' . $id . ',id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $servic->title = $request->title;
        $servic->short_desc = $request->short_desc;
        $servic->slug = Str::slug($request->slug);
        $servic->content = $request->content;
        $servic->status = $request->status;
        $servic->save();

        if ($request->imageId > 0) {
            $oldImage = $servic->image;
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $servic->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/service/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(500, 600);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/service/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $servic->image = $filename;
                $servic->save();

                if ($oldImage !== '') {
                    File::delete(public_path('uploads/service/samll/' . $oldImage));
                    File::delete(public_path('uploads/service/large/' . $oldImage));
                }
            }
        }

        return response()->json([
            'status' => true,
            'message' => 'Service Updated Successfully'
        ]);
    }

    // show single serviece data
    public function show($id)
    {
        $servic = Service::find($id);

        if ($servic == null) {
            return response()->json([
                'status' => false,
                'message' => 'Service Not Found'
            ]);
        }

        return response()->json([
            'status' => true,
            'data' => $servic
        ]);
    }

    // delete service
    public function destroy($id)
    {
        $servic = Service::find($id);

        if ($servic == null) {
            return response()->json([
                'status' => false,
                'message' => 'Service Not Found'
            ]);
        }

        $servic->delete();

        return response()->json([
            'status' => true,
            'message' => 'Service Deleted Successfully'
        ]);
    }
}
