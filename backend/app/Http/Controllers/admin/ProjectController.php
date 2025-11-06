<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class ProjectController extends Controller
{
    // Fetch all projects
    public function index()
    {
        $project = Project::orderBy('created_at', 'DESC')->get();

        return response()->json([
            'status' => 'success',
            'data' => $project,
        ]);
    }

    // Insert a new project
    public function store(Request $request)
    {
        $request->merge(['slug' => Str::slug($request->slug)]);

        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:projects,slug',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $project = new Project();
        $project->title = $request->title;
        $project->slug = Str::slug($request->slug);
        $project->short_desc = $request->short_desc;
        $project->content = $request->content;
        $project->construction_type = $request->construction_type;
        $project->sector = $request->sector;
        $project->location = $request->location;
        $project->status = $request->status;
        $project->save();

        if ($request->imageId > 0) {
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $project->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/project/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(500, 600);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/project/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $project->image = $filename;
                $project->save();
            }
        }

        return response()->json([
            'status' => true,
            'message' => 'Projects created successfully'
        ]);
    }

    // Update Project
    public function update(Request $request, $id)
    {
        $project = Project::find($id);
        if ($project == null) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found'
            ]);
        }

        $request->merge(['slug' => Str::slug($request->slug)]);

        $validator = Validator::make($request->all(), [
            'title' => 'required',
            'slug' => 'required|unique:projects,slug,' . $id . ',id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors()
            ]);
        }

        $project->title = $request->title;
        $project->slug = Str::slug($request->slug);
        $project->short_desc = $request->short_desc;
        $project->content = $request->content;
        $project->construction_type = $request->construction_type;
        $project->sector = $request->sector;
        $project->location = $request->location;
        $project->status = $request->status;
        $project->save();

        if ($request->imageId > 0) {
            $oldImage = $project->image;
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $project->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/project/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(500, 600);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/project/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $project->image = $filename;
                $project->save();
            }
            if ($oldImage !== '') {
                File::delete(public_path('uploads/project/samll/' . $oldImage));
                File::delete(public_path('uploads/project/large/' . $oldImage));
            }
        }

        return response()->json([
            'status' => true,
            'message' => 'Projects Update successfully'
        ]);
    }

    public function show($id)
    {
        $project = Project::find($id);
        if ($project == null) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $project
        ]);
    }

    public function destroy($id)
    {
        $project = Project::find($id);

        if ($project == null) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found'
            ]);
        }

        File::delete(public_path('uploads/project/samll/' . $project->image));
        File::delete(public_path('uploads/project/large/' . $project->image));

        $project->delete();
        return response()->json([
            'status' => true,
            'message' => 'Project deleted successfully'
        ]);
    }
}
