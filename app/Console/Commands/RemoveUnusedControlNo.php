<?php

namespace App\Console\Commands;

use App\Models\ControlNumber;
use Illuminate\Console\Command;
use Log;

class RemoveUnusedControlNo extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'automate:remove-unused-control-no';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        try {
            // Count first (fast, no data loaded)
            $count = ControlNumber::where('status', 'unused')->count();

            // Delete unused control numbers
            ControlNumber::where('status', 'unused')->delete();

            Log::channel('automation')->info("Removed {$count} unused control numbers");
        } catch (\Exception $e) {
            Log::channel('automation')->error($e->getMessage());
        }
    }
}
