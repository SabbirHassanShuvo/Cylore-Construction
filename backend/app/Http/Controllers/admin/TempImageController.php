<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\TempImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;


class TempImageController extends Controller
{
    // Store image in temp folder
    public function store(Request $request)
    {
        $validate = Validator::make($request->all(), [
            'image' => 'required|image|mimes:jpeg,png,jpg',
        ]);

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validate->errors('image')
            ]);
        }

        $image = $request->image;
        $ext = $image->getClientOriginalExtension();
        $imageName = strtotime('now') . '.' . $ext;
        $model = new TempImage();
        $model->name = $imageName;
        $model->save();

        $image->move(public_path('uploads/temp'), $imageName); //move image to temp folder

        // Create Samll Thumbnail
        $destpath = public_path('uploads/temp/thumb/' . $imageName); //destination path
        $manager = new ImageManager(Driver::class);
        $image = $manager->read(public_path('uploads/temp/' . $imageName));
        $image->coverDown(300, 300);
        $image->save($destpath);

        return response()->json([
            'status' => true,
            'data' => $model,
            'message' => 'Image uploaded successfully',
        ]);
    }
}
