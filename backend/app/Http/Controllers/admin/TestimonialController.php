<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\File;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
use App\Models\TempImage;
use App\Models\Testimonial;

class TestimonialController extends Controller
{
    public function index()
    {
        $testimonial = Testimonial::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $testimonial,
        ]);
    }
    public function show($id)
    {
        $testimonial = Testimonial::find($id);

        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'message' => 'Testimonial not found',
            ]);
        }

        return response()->json([
            'status' => true,
            'data' => $testimonial,
        ]);
    }
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'testimonial' => 'required',
            'citation' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ]);
        }

        $testi = new Testimonial();
        $testi->testimonial = $request->testimonial;
        $testi->citation = $request->citation;
        $testi->save();
        if ($request->imageId > 0) {
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $testi->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/testimonial/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(300, 300);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/testimonial/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $testi->image = $filename;
                $testi->save();
            }
        }

        return response()->json([
            'status' => true,
            'message' => 'Tesimonial created successfully',
        ]);
    }
    public function update(Request $request, $id)
    {
        $testi = Testimonial::find($id);
        if ($testi == null) {
            return response()->json([
                'status' => false,
                'message' => 'Article not found',
            ]);
        }
        $validator = Validator::make($request->all(), [
            'testimonial' => 'required',
            'citation' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ]);
        }

        $testi->testimonial = $request->testimonial;
        $testi->citation = $request->citation;
        $testi->save();
        if ($request->imageId > 0) {
            $oldImage = $testi->image;
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $testi->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/testimonial/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(300, 300);
                $image->save($smallDestPath);

                // Create Large Thumbnail
                $largeDestPath = public_path('uploads/testimonial/large/' . $filename);
                $image = $manager->read($sourcPath);
                $image->scaleDown(1200);
                $image->save($largeDestPath);

                $testi->image = $filename;
                $testi->save();
            }
        }
        if ($oldImage !== '') {
            File::delete(public_path('uploads/testimonial/samll/' . $oldImage));
            File::delete(public_path('uploads/testimonial/large/' . $oldImage));
        }
        return response()->json([
            'status' => true,
            'message' => 'Tesimonial Update successfully',
        ]);
    }
    public function destroy($id)
    {
        $testimonial = Testimonial::find($id);

        if ($testimonial == null) {
            return response()->json([
                'status' => false,
                'message' => 'Testimonial not found'
            ]);
        }

        File::delete(public_path('uploads/testimonial/samll/' . $testimonial->image));
        File::delete(public_path('uploads/testimonial/large/' . $testimonial->image));

        $testimonial->delete();
        return response()->json([
            'status' => true,
            'message' => 'Testimonial deleted successfully'
        ]);
    }
}
