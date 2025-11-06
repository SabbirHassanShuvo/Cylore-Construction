<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Member;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\TempImage;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class MemberController extends Controller
{
    public function index()
    {
        $member = Member::orderBy('created_at', 'desc')->get();
        return response()->json([
            'status' => true,
            'data' => $member,
        ]);
    }
    public function show($id)
    {
        $member = Member::find($id);

        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => 'Member not found',
            ]);
        }

        return response()->json([
            'status' => true,
            'data' => $member,
        ]);
    }
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'job_title' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ]);
        }

        $member = new Member();
        $member->name = $request->name;
        $member->job_title = $request->job_title;
        $member->linkedin_url = $request->linkedin_url;
        $member->status = $request->status;
        $member->save();
        if ($request->imageId > 0) {
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $member->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/member/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(400, 500);
                $image->save($smallDestPath);
                $member->image = $filename;
                $member->save();
            }
        }

        return response()->json([
            'status' => true,
            'message' => 'Member created successfully',
        ]);
    }

    public function update(Request $request, $id)
    {
        $member = Member::find($id);
        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => 'Member not found',
            ]);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'job_title' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validator->errors(),
            ]);
        }

        $member->name = $request->name;
        $member->job_title = $request->job_title;
        $member->linkedin_url = $request->linkedin_url;
        $member->status = $request->status;
        $member->save();
        if ($request->imageId > 0) {
            $oldImage = $member->image;
            $temImage = TempImage::find($request->imageId);
            if ($temImage != null) {
                $ext = pathinfo($temImage->name, PATHINFO_EXTENSION);
                $filename = strtotime('now') . $member->id . '.' . $ext;

                // Source Path
                $sourcPath = public_path('uploads/temp/' . $temImage->name);
                if (!file_exists($sourcPath)) {
                    return response()->json(['status' => false, 'message' => 'Source image not found']);
                }

                // Image Manager
                $manager = new ImageManager(new Driver());

                // Create Small Thumbnail
                $smallDestPath = public_path('uploads/member/samll/' . $filename);
                $image = $manager->read($sourcPath);
                $image->coverDown(400, 500);
                $image->save($smallDestPath);
                $member->image = $filename;
                $member->save();
            }
        }
        if ($oldImage !== '') {
            File::delete(public_path('uploads/member/samll/' . $oldImage));
        }
        return response()->json([
            'status' => true,
            'message' => 'Member update successfully',
        ]);
    }

    public function destroy($id)
    {
        $member = Member::find($id);

        if ($member == null) {
            return response()->json([
                'status' => false,
                'message' => 'Member not found'
            ]);
        }

        File::delete(public_path('uploads/member/samll/' . $member->image));

        $member->delete();
        return response()->json([
            'status' => true,
            'message' => 'Member deleted successfully'
        ]);
    }
}
